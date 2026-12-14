import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase.js';

// Demande de lien de réinitialisation. Le mail part via le SMTP configuré dans Supabase Auth
// (Resend). Réponse volontairement identique que l'email existe ou non.
export default function MotDePasseOublie() {
  const [email, setEmail] = useState('');
  const [etat, setEtat] = useState('idle'); // idle | envoi | ok | erreur
  const [message, setMessage] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setEtat('envoi');
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/nouveau-mot-de-passe`,
    });
    if (error) {
      setEtat('erreur');
      setMessage(/rate limit/i.test(error.message)
        ? 'Trop de demandes. Réessayez dans quelques minutes.'
        : "L'envoi a échoué. Réessayez plus tard ou contactez votre institut.");
      return;
    }
    setEtat('ok');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="title-display text-2xl mb-2 text-center">Mot de passe oublié</h1>
      <p className="text-sm text-muted text-center mb-10">Saisissez votre email : vous recevrez un lien pour choisir un nouveau mot de passe.</p>
      {etat === 'ok' ? (
        <div className="card space-y-3 text-center">
          <p>Si un compte existe pour <strong>{email}</strong>, un email vient de partir.</p>
          <p className="text-sm text-muted">Pensez à vérifier les indésirables. Le lien est valable une heure.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="card space-y-5">
          <div>
            <label className="field-label" htmlFor="email">Email</label>
            <input id="email" type="email" required autoComplete="email" value={email}
              onChange={(e) => setEmail(e.target.value)} className="field-control" />
          </div>
          {etat === 'erreur' && <p className="text-incorrect text-sm">{message}</p>}
          <button type="submit" disabled={etat === 'envoi'} className="btn-primary w-full">
            {etat === 'envoi' ? 'Envoi…' : 'Envoyer le lien'}
          </button>
        </form>
      )}
      <p className="mt-6 text-center text-sm text-muted">
        <Link to="/admin/login" className="underline">Connexion administrateur</Link> · <Link to="/eleve/login" className="underline">Espace élève</Link>
      </p>
    </div>
  );
}
