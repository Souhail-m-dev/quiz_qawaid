-- Examen Hisnul Mouslim: 50 QCM tirés au hasard de la banque révision (quiz_questions)
-- de l'instance Abou Abdelwahab: jusqu'à 16 faciles + jusqu'à 16 difficiles, complétées en moyennes.
-- (Au 2026-10-02 la banque n'a que 8 faciles / 11 difficiles / 534 moyennes → 8 + 31 + 11.)
-- Script ponctuel (pas une migration): à lancer dans le SQL editor Supabase.
-- L'examen est créé FERMÉ (is_open=false): relire, puis l'ouvrir depuis /admin.
-- Relancer = nouveau tirage; changer le slug ou supprimer l'examen avant.

do $$
declare
  v_tenant uuid;
  v_snapshot jsonb;
begin
  select id into v_tenant from public.tenants where host = 'qawaid.abouabdelwahab.com';
  if v_tenant is null then raise exception 'tenant introuvable'; end if;

  with pool as (
    select q.id, q.difficulte, q.question, q.options, q.correct_index, q.justification,
           row_number() over (partition by q.difficulte order by random()) as rn
    from public.quiz_questions q
    join public.quiz_courses c on c.id = q.course_id
    where c.tenant_id = v_tenant
      and c.subject ilike '%hisn%'
      and jsonb_typeof(q.options) = 'array'
  ), extremes as (
    select * from pool where difficulte in ('facile', 'difficile') and rn <= 16
  ), pick as (
    select * from extremes
    union all
    (select * from pool where difficulte = 'moyenne' order by rn limit 50 - (select count(*) from extremes))
  )
  select jsonb_agg(jsonb_build_object(
           'id', id::text,
           'type', 'mcq',
           'points', 1,
           'question', question,
           'options', options,
           'reponseCorrecte', correct_index,
           'justification', coalesce(justification, '')
         ) order by random())
  into v_snapshot
  from pick;

  if jsonb_array_length(coalesce(v_snapshot, '[]')) <> 50 then
    raise exception 'tirage = % questions au lieu de 50 (pas assez de faciles/moyennes/difficiles ?)',
      jsonb_array_length(coalesce(v_snapshot, '[]'));
  end if;

  insert into public.exams
    (tenant_id, title, slug, instructions, subject, is_open, certificate_min_score, question_ids, questions_snapshot)
  values
    (v_tenant, 'Examen Hisnul Mouslim — 50 questions', 'hisn-examen-50',
     '50 questions à choix multiple.', 'Hisnul Mouslim', false, 80,
     (select jsonb_agg(e->'id') from jsonb_array_elements(v_snapshot) e),
     v_snapshot);
end $$;

-- Contrôle
select title, is_open, jsonb_array_length(questions_snapshot) as nb,
       (select count(*) from jsonb_array_elements(questions_snapshot) e
         join public.quiz_questions q on q.id = (e->>'id')::uuid where q.difficulte = 'facile')    as faciles,
       (select count(*) from jsonb_array_elements(questions_snapshot) e
         join public.quiz_questions q on q.id = (e->>'id')::uuid where q.difficulte = 'moyenne')   as moyennes,
       (select count(*) from jsonb_array_elements(questions_snapshot) e
         join public.quiz_questions q on q.id = (e->>'id')::uuid where q.difficulte = 'difficile') as difficiles
from public.exams where slug = 'hisn-examen-50';
