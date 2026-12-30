import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../auth/AuthContext';
import { localAuthService, AUTH_ERROR_MESSAGES } from '../auth/authService';
import { AppRoutes } from '../App';

function renderAt(initialEntries: string[]) {
  return render(
    <AuthProvider service={localAuthService}>
      <MemoryRouter initialEntries={initialEntries}>
        <AppRoutes />
      </MemoryRouter>
    </AuthProvider>,
  );
}

describe('owfa Phase 1 entry experience', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders landing sections, anchor targets, marquee, and single hero signup CTA', () => {
    renderAt(['/']);

    expect(screen.getByRole('heading', { name: /spot sharper/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /a market agent, not a signal bot/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /three steps from discovery to discipline/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /ready to trade with the owfa agent/i })).toBeInTheDocument();

    expect(screen.queryByText(/how the agent works/i)).not.toBeInTheDocument();
    expect(document.getElementById('suite')).not.toBeNull();
    expect(document.getElementById('regime')).not.toBeNull();
    expect(document.getElementById('how-it-works')).not.toBeNull();
    expect(screen.getByLabelText(/live market snapshot/i)).toBeInTheDocument();

    const launchLinks = screen.getAllByRole('link', { name: /launch/i });
    expect(launchLinks[0]).toHaveAttribute('href', '/auth?mode=signup');
  });

  it('blocks sign up when 18+ attestation is unchecked without mutating auth state', async () => {
    const user = userEvent.setup();
    renderAt(['/auth?mode=signup']);

    await user.type(screen.getByLabelText(/email/i), 'trader@owfa.com');
    await user.type(screen.getByLabelText(/^password$/i), 'strongpass1');
    await user.click(screen.getByRole('button', { name: /create account/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      AUTH_ERROR_MESSAGES.UNDERAGE_NOT_CONFIRMED,
    );
    expect(localAuthService.getSession()).toBeNull();
  });

  it('creates an account without region checkbox, lands on /welcome with seven module links, and opens stub route', async () => {
    const user = userEvent.setup();
    renderAt(['/auth?mode=signup']);

    expect(screen.queryByLabelText(/available in my region/i)).not.toBeInTheDocument();

    await user.type(screen.getByLabelText(/email/i), 'Trader@owfa.com');
    await user.type(screen.getByLabelText(/^password$/i), 'strongpass1');
    await user.selectOptions(screen.getByLabelText(/^region$/i), 'DE');
    await user.click(screen.getByLabelText(/at least 18 years old/i));
    await user.click(screen.getByRole('button', { name: /create account/i }));

    expect(await screen.findByRole('heading', { name: /^welcome$/i })).toBeInTheDocument();
    expect(screen.getByText(/signed in as trader@owfa.com/i)).toBeInTheDocument();

    for (const path of [
      '/select',
      '/agents',
      '/dashboard',
      '/stocks',
      '/regime',
      '/toolkit',
      '/wins',
    ]) {
      expect(screen.getByText(path)).toBeInTheDocument();
    }

    await user.click(screen.getByRole('link', { name: /regime report/i }));
    expect(await screen.findByRole('heading', { name: /regime report/i })).toBeInTheDocument();
    expect(screen.getByText(/UNAVAILABLE or UNCALCULATED/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to welcome hub/i })).toHaveAttribute(
      'href',
      '/welcome',
    );
  });

  it('preserves typed email on failed sign in and supports deep link redirect after success', async () => {
    await localAuthService.signUp({
      email: 'alice@owfa.com',
      password: 'password123',
      regionCode: 'US',
      isAdultConfirmed: true,
    });
    await localAuthService.signOut();

    const user = userEvent.setup();
    renderAt(['/regime']);

    expect(await screen.findByRole('heading', { name: /welcome back/i })).toBeInTheDocument();

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/^password$/i);

    await user.type(emailInput, 'alice@owfa.com');
    await user.type(passwordInput, 'wrongpass');
    await user.click(screen.getByRole('button', { name: /^sign in$/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      AUTH_ERROR_MESSAGES.INVALID_CREDENTIALS,
    );
    expect(emailInput).toHaveValue('alice@owfa.com');

    await user.clear(passwordInput);
    await user.type(passwordInput, 'password123');
    await user.click(screen.getByRole('button', { name: /^sign in$/i }));

    expect(await screen.findByRole('heading', { name: /regime report/i })).toBeInTheDocument();
  });

  it('clears session on /logout and handles corrupt localStorage gracefully', async () => {
    window.localStorage.setItem('owfa.phase1.session', '{not valid json');
    window.localStorage.setItem('owfa.phase1.accounts', '{also broken');
    expect(localAuthService.getSession()).toBeNull();

    await localAuthService.signUp({
      email: 'bob@owfa.com',
      password: 'password123',
      regionCode: 'GB',
      isAdultConfirmed: true,
    });
    expect(localAuthService.getSession()).not.toBeNull();

    renderAt(['/logout']);
    await waitFor(() => {
      expect(localAuthService.getSession()).toBeNull();
    });
    expect(await screen.findByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
  });
});
