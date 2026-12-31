import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Eye, EyeOff, Lock, ShieldAlert } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  DEMO_ADMIN_ACCESS_CODE,
  DEMO_ADMIN_EMAIL,
  validateDemoAdminLogin,
} from '../utils/adminAuth';
import { CorbelAdminDashboard } from '../components/admin/CorbelAdminDashboard';
import '../components/admin/corbel.css';

export const AdminPage: React.FC = () => {
  const { isAdminUnlocked, unlockAdminDemo, navigate, state } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (isAdminUnlocked) {
    return <CorbelAdminDashboard />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateDemoAdminLogin(email, password);
    if (!res.ok) {
      setError(res.error ?? 'Identifiants invalides.');
      return;
    }
    setError('');
    unlockAdminDemo();
  };

  return (
    <div
      data-theme="light"
      data-palette="violet"
      className="cb relative isolate flex min-h-screen w-full items-center justify-center overflow-x-clip px-4 py-12"
    >
      <div className="cb-mesh pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[440px]"
      >
        <div className="mb-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="cb-btn cb-btn-sm"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Retour à la vitrine
          </button>
          <span className="rounded-full bg-[var(--cb-primary-soft)] px-3 py-1 text-[11px] font-bold text-[var(--cb-primary-ink)]">
            /admin
          </span>
        </div>

        <div className="cb-pane p-6 sm:p-8 shadow-xl">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-[var(--cb-pill)] text-[var(--cb-on-pill)]">
              <Lock size={19} aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-xl font-bold tracking-[-0.02em] leading-tight">
                Espace Atelier — {state.settings.brandName}
              </h1>
              <p className="text-xs cb-muted">Connexion réservée à l’administration</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="mb-1.5 block text-xs font-semibold cb-muted">
                Identifiant (e-mail)
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="vina@anbs-creart.bj"
                className="cb-input text-sm"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="mb-1.5 block text-xs font-semibold cb-muted">
                Mot de passe
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="••••••••••"
                  className="cb-input cb-input-pr text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                  className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full cb-muted hover:bg-[var(--cb-well)]"
                >
                  {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-[var(--cb-down-soft)] px-3.5 py-2.5 text-xs font-semibold text-[var(--cb-down)]"
              >
                {error}
              </p>
            )}

            <button type="submit" className="cb-btn cb-btn-ink cb-btn-lg w-full mt-2">
              Accéder au tableau de bord
            </button>
          </form>

          <div className="mt-6 rounded-2xl bg-[var(--cb-well)] p-4 space-y-2">
            <div className="flex items-start gap-2 text-xs text-[var(--cb-muted)]">
              <ShieldAlert size={15} className="mt-0.5 shrink-0 text-[var(--cb-warn)]" aria-hidden="true" />
              <p className="leading-relaxed">
                <b className="font-semibold text-[var(--cb-text)]">Démonstration locale.</b> Cet
                écran est préparé pour être relié ultérieurement à <b>CKBase</b> (authentification
                serveur sécurisée).
              </p>
            </div>
            <div className="border-t border-[var(--cb-line)] pt-2 text-[11.5px] cb-faint flex flex-wrap items-center justify-between gap-2">
              <span>
                Démo : <code className="font-semibold text-[var(--cb-text)]">{DEMO_ADMIN_EMAIL}</code>
              </span>
              <span>
                Code : <code className="font-semibold text-[var(--cb-text)]">{DEMO_ADMIN_ACCESS_CODE}</code>
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
