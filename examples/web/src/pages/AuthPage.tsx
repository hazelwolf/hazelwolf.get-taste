import { Compass } from 'lucide-react';
import type React from 'react';
import { useState } from 'react';
import { Button, Input } from '../components/ui';
import { useApp } from '../context/AppContext';

export const AuthPage: React.FC<{ mode: 'signin' | 'signup' }> = ({ mode }) => {
  const { signIn, navigate, pushToast } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const isSignUp = mode === 'signup';

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (isSignUp && !name.trim()) errs.name = 'Full name is required.';
    if (!email.includes('@')) errs.email = 'Enter a valid email address.';
    if (password.length < 6) errs.password = 'Password must be at least 6 characters.';
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    window.setTimeout(() => {
      signIn(email.trim(), isSignUp ? name.trim() : undefined);
      setLoading(false);
      pushToast('success', isSignUp ? 'Account created' : 'Welcome back', `Signed in as ${email.trim()}`);
      navigate('/');
    }, 600);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--wf-space-xl) 0' }}>
      <div
        className="wf-card wf-card-pad"
        style={{ width: 'min(440px, 100%)', display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-md)' }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 'var(--wf-space-xs)',
          }}
        >
          <div className="wf-brand-mark" style={{ width: 44, height: 44 }}>
            <Compass size={22} />
          </div>
          <h1 style={{ fontSize: 'var(--wf-text-xl)' }}>{isSignUp ? 'Join Wayfarer' : 'Sign in to Wayfarer'}</h1>
          <p className="wf-muted">
            {isSignUp
              ? 'Start planning multi-day trips and saving destinations.'
              : 'Access your saved trips and custom itineraries.'}
          </p>
        </div>

        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-sm)' }}>
          {isSignUp && (
            <Input
              id="authName"
              label="Full Name"
              placeholder="Jane Cooper"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={errors.name}
            />
          )}
          <Input
            id="authEmail"
            label="Email"
            type="email"
            placeholder="jane@wayfarer.app"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />
          <Input
            id="authPass"
            label="Password"
            type="password"
            placeholder="••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            helperText="Minimum 6 characters."
          />
          <Button type="submit" variant="primary" size="lg" loading={loading}>
            {isSignUp ? 'Create Account' : 'Sign In'}
          </Button>
        </form>

        <div style={{ textAlign: 'center', fontSize: 'var(--wf-text-xs)' }} className="wf-muted">
          {isSignUp ? (
            <>
              Already have an account?{' '}
              <button
                type="button"
                className="wf-footer-link"
                style={{ color: 'var(--wf-accent)', fontWeight: 600 }}
                onClick={() => navigate('/signin')}
              >
                Sign In
              </button>
            </>
          ) : (
            <>
              New to Wayfarer?{' '}
              <button
                type="button"
                className="wf-footer-link"
                style={{ color: 'var(--wf-accent)', fontWeight: 600 }}
                onClick={() => navigate('/signup')}
              >
                Create an account
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
