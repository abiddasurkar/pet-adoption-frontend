import React, { useContext, useEffect, useRef, useCallback } from 'react';
import { AuthContext } from '../context/AuthContext';
import { UIContext } from '../context/UIContext';

export const GOOGLE_CLIENT_ID =
  process.env.REACT_APP_GOOGLE_CLIENT_ID ||
  '758239824773-8g5ata2g7l1gnaukhmd0qt8eqfc342u3.apps.googleusercontent.com';

export default function GoogleSignInButton({ onSuccess, text = 'continue_with' }) {
  const { googleLogin } = useContext(AuthContext);
  const { showToast } = useContext(UIContext);
  const containerRef = useRef(null);

  const handleCredential = useCallback(
    async (response) => {
      const idToken = response?.credential;
      if (!idToken) {
        showToast('No credential received from Google.', 'error');
        return;
      }

      const result = await googleLogin(idToken);
      if (result.success) {
        showToast('Signed in with Google!', 'success');
        if (onSuccess) {
          onSuccess(result.data);
        }
      } else {
        showToast(result.error || 'Google sign-in failed.', 'error');
      }
    },
    [googleLogin, onSuccess, showToast]
  );

  useEffect(() => {
    let attempts = 0;
    const renderGoogleButton = () => {
      if (!window.google?.accounts?.id || !containerRef.current) {
        return false;
      }
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleCredential,
        auto_select: false,
        use_fedcm_for_prompt: false,
      });
      containerRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(containerRef.current, {
        theme: 'outline',
        size: 'large',
        type: 'standard',
        shape: 'rectangular',
        text,
        width: 320,
      });
      return true;
    };

    if (renderGoogleButton()) {
      return undefined;
    }

    const timer = setInterval(() => {
      attempts += 1;
      if (renderGoogleButton() || attempts > 40) {
        clearInterval(timer);
      }
    }, 150);

    return () => clearInterval(timer);
  }, [handleCredential, text]);

  return (
    <div className="mt-4">
      <div className="relative flex py-3 items-center">
        <div className="flex-grow border-t border-gray-200" />
        <span className="flex-shrink mx-3 text-xs uppercase tracking-wider text-gray-400">
          or
        </span>
        <div className="flex-grow border-t border-gray-200" />
      </div>
      <div
        ref={containerRef}
        data-testid="google-signin-container"
        className="flex justify-center min-h-[44px]"
      />
    </div>
  );
}
