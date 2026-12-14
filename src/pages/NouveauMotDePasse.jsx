import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase.js';

// Arrivée depuis le lien de réinitialisation. detectSessionInUrl est désactivé dans le client :
// on ouvre la session de récupération à la main (flux implicite #access_token ou PKCE ?code=).
async function ouvrirSessionDepuisUrl() {
  const hash = new URLSearchParams(window.location.hash.slice(1));
  const query = new URLSearchParams(window.location.search);
  const err = hash.get('error_description') || query.get('error_description');
  if (err) return { error: err };
  if (hash.get('access_token')) {
    const { error } = await supabase.auth.setSession({
      access_token: hash.get('access_token'),
      refresh_token: hash.get('refresh_token'),
    });
    return { error: error?.message };
  }
  if (query.get('code')) {
    const { error } = await supabase.auth.exchangeCodeForSession(query.get('code'));
    return { error: error?.message };
  }
  const { data } = await supabase.auth.getSession();
  return { error: data.session ? null : 'Lien absent ou déjà utilisé.' };
}

export default function NouveauMotDePasse() {
  const [pret, setPret] = useState(false);
  const [lienKo, setLienKo] = useState(null);
  const [mdp, setMdp] = useState('');
  const [mdp2, setMdp2] = useState('');
  const [etat, setEtat] = useState('idle'); // idle | envoi | ok
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    ouvrirSessionDepuisUrl().then(({ error }) => {
      window.history.replaceState(null, '', window.location.pathname);
      if (error) setLienKo(error);
      setPret(true);
    });
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    setErreur('');
    if (mdp.length < 8) return setErreur('8 caractères minimum.');
    if (mdp !== mdp2) return setErreur('Les deux mots de passe ne correspondent pas.');
    setEtat('envoi');
    const { error } = await supabase.auth.updateUser({ password: mdp });
    if (error) {
      setEtat('idle');
      setErreur(/different from the old/i.test(error.message)
        ? "Choisissez un mot de passe différent de l'ancien."
        : "Échec de l'enregistrement. Redemandez un lien.");
      return;
    }
    await supabase.auth.signOut();
    setEtat('ok');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="title-display text-2xl mb-10 text-center">Nouveau mot de passe</h1>
      {!pret ? (
        <p className="text-center text-muted">Vérification du lien…</p>
      ) : lienKo ? (
        <div className="card space-y-3 text-center">
          <p>Ce lien n'est plus valable (expiré ou déjà utilisé).</p>
          <Link to="/mot-de-passe-oublie" className="btn-primary">Recevoir un nouveau lien</Link>
        </div>
      ) : etat === 'ok' ? (
        <div className="card space-y-4 text-center">
          <p>Mot de passe enregistré. Vous pouvez vous connecter.</p>
          <div className="flex justify-center gap-3">
            <Link to="/admin/login" className="btn-secondary">Administration</Link>
            <Link to="/eleve/login" className="btn-primary">Espace élève</Link>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="card space-y-5">
          <div>
            <label className="field-label" htmlFor="mdp">Nouveau mot de passe</label>
            <input id="mdp" type="password" autoComplete="new-password" required value={mdp}
              onChange={(e) => setMdp(e.target.value)} className="field-control" />
          </div>
          <div>
            <label className="field-label" htmlFor="mdp2">Confirmer</label>
            <input id="mdp2" type="password" autoComplete="new-password" required value={mdp2}
              onChange={(e) => setMdp2(e.target.value)} className="field-control" />
          </div>
          {erreur && <p className="text-incorrect text-sm">{erreur}</p>}
          <button type="submit" disabled={etat === 'envoi'} className="btn-primary w-full">
            {etat === 'envoi' ? 'Enregistrement…' : 'Enregistrer'}
          </button>
        </form>
      )}
    </div>
  );
}
