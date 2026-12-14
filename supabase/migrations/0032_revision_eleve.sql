-- Rendre les quiz de révision réservés à une classe atteignables par l'élève.
--
-- Symptôme: un cours de révision créé avec class_id posé n'apparaît nulle part
-- pour un élève inscrit, approuvé, membre de cette classe. student_progress()
-- renvoie pourtant bien la ligne (course_id non null) — c'est l'interface qui
-- n'a aucune porte vers /revision pour un cours réservé (0031 a retiré ce
-- contenu des pages publiques sans jamais créer la surface privée de
-- remplacement).
--
-- Trois correctifs, dans l'ordre de la chaîne classe -> matière -> cours -> élève.

-- 1. quiz_questions_by_course: autorisation.
--    Cette fonction est le SEUL point de passage de tous les appelants
--    (QuizRoute.jsx charge les questions exclusivement par ici). Elle n'avait
--    ni tenant, ni classe, ni auth: un uuid de cours suffisait à lire
--    questions ET bonnes réponses, cross-tenant, anon, y compris pour un
--    cours réservé à une classe. Fixe la cause racine et le trou de sécurité
--    au même endroit.
drop function if exists public.quiz_questions_by_course(uuid);

create or replace function public.quiz_questions_by_course(p_course_id uuid, p_host text default null)
returns table(id uuid, difficulte text, question text, options jsonb,
              correct_index int, justification text)
language plpgsql stable security definer set search_path = public as $$
declare v_class uuid; v_tenant uuid; v_uid uuid := auth.uid();
begin
  select c.class_id, c.tenant_id into v_class, v_tenant
    from public.quiz_courses c where c.id = p_course_id;
  if not found then return; end if;

  -- Public callers must prove the course belongs to the current instance.
  -- Student/staff callers are bound to their profile tenant instead.
  if v_uid is null then
    if p_host is null or not exists (
      select 1 from public.tenants t where t.id = v_tenant and t.host = p_host
    ) then
      raise exception 'Cours introuvable.';
    end if;
  elsif not exists (
    select 1 from public.profiles p
     where p.id = v_uid
       and (p.is_platform_admin is true or p.tenant_id = v_tenant)
  ) then
    raise exception 'Cours introuvable.';
  end if;

  -- class_id null = cours public (lien + mot de passe matière): inchangé.
  -- class_id posé = réservé: élève approuvé de CETTE classe, ou staff de l'instance.
  if v_class is not null and not exists (
    select 1 from public.profiles p
     where p.id = auth.uid()
       and ( p.is_platform_admin is true
          or (p.role = 'eleve' and p.status = 'approved' and p.class_id = v_class)
          or (p.role in ('owner','editeur','correcteur') and p.tenant_id = v_tenant) )
  ) then
    raise exception 'Quiz réservé aux élèves de cette classe.';
  end if;

  return query
    select q.id, q.difficulte, q.question, q.options, q.correct_index, q.justification
    from public.quiz_questions q where q.course_id = p_course_id order by q.position;
end $$;

grant execute on function public.quiz_questions_by_course(uuid, text) to anon, authenticated;

-- 2. student_progress: exposer le nombre de questions du cours, sans quoi le
--    front ne peut pas savoir s'il y a quelque chose à réviser. Le type de
--    retour change -> drop explicite obligatoire (cf. 42P13 rencontré sur 0028).
drop function if exists public.student_progress(uuid);

create or replace function public.student_progress(p_student_id uuid default null)
returns table (
  matiere_id uuid, matiere_name text,
  course_id uuid, course_number int, course_title text, course_question_count bigint,
  exam_id uuid, exam_slug text, exam_title text,
  candidate_id uuid, score numeric, total numeric,
  started_at timestamptz, submitted_at timestamptz, graded_at timestamptz,
  answers jsonb
)
language plpgsql stable security definer set search_path = public as $$
declare v_student uuid := coalesce(p_student_id, auth.uid()); v_tenant uuid; v_class uuid;
begin
  if v_student is null then
    raise exception 'Authentification requise.';
  end if;

  select tenant_id, class_id into v_tenant, v_class
    from public.profiles where id = v_student;

  if v_student <> auth.uid() then
    if not (public.is_platform_admin()
            or (public.is_tenant_admin() and v_tenant = public.current_tenant_id())) then
      raise exception 'Accès refusé.';
    end if;
  end if;

  return query
  select
    m.id, m.name,
    c.id, c.number, c.title,
    (select count(*) from public.quiz_questions q where q.course_id = c.id),
    e.id, e.slug, e.title,
    cand.id, a.score, a.total,
    a.started_at, a.submitted_at, a.graded_at,
    a.answers
  from public.student_matiere_ids(v_student) sm
  join public.matieres m on m.id = sm.matiere_id
  left join public.quiz_courses c
         on c.subject_id = m.id
        and c.tenant_id = m.tenant_id
        and (c.class_id is null or c.class_id = v_class)
  left join public.exams e
         on e.course_id = c.id
        and e.tenant_id = m.tenant_id
        and (e.class_id is null or e.class_id = v_class)
  left join public.candidates cand on cand.exam_id = e.id and cand.student_id = v_student
  left join lateral (
    select at.score, at.total, at.started_at, at.submitted_at, at.graded_at, at.answers
    from public.attempts at
    where at.candidate_id = cand.id
    order by at.started_at desc limit 1
  ) a on true
  order by m.position, m.name, c.created_at, c.position, c.number nulls last, e.title;
end $$;

grant execute on function public.student_progress(uuid) to authenticated;

-- 3. quiz_subjects_by_host: cohérence avec 0031, oubliée à l'époque. Sans ce
--    filtre, une matière dont tous les cours sont réservés à une classe
--    apparaît dans le sélecteur /revision avec un compteur non nul, puis
--    quiz_courses_by_host ne renvoie rien -> "Aucun cours avec des questions
--    pour l'instant.".
create or replace function public.quiz_subjects_by_host(p_host text)
returns table(subject text, course_count bigint)
language sql stable security definer set search_path = public as $$
  select c.subject, count(*)
  from public.quiz_courses c
  join public.tenants t on t.id = c.tenant_id
  where t.host = p_host
    and c.class_id is null
  group by c.subject
  order by c.subject;
$$;

grant execute on function public.quiz_subjects_by_host(text) to anon, authenticated;
