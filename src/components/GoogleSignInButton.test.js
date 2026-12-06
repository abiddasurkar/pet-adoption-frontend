import React from 'react';
import '@testing-library/jest-dom';
import { render, act } from '@testing-library/react';
import GoogleSignInButton, { GOOGLE_CLIENT_ID } from './GoogleSignInButton';
import { AuthContext } from '../context/AuthContext';
import { UIContext } from '../context/UIContext';

jest.mock('axios', () => ({
  create: () => ({
    interceptors: {
      request: { use: jest.fn() },
      response: { use: jest.fn() },
    },
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
  }),
}));

describe('GoogleSignInButton', () => {
  afterEach(() => {
    delete window.google;
    jest.restoreAllMocks();
  });

  test('initializes Google Identity Services and calls googleLogin on credential callback', async () => {
    let capturedCallback = null;
    const initialize = jest.fn(({ callback }) => {
      capturedCallback = callback;
    });
    const renderButton = jest.fn();
    window.google = {
      accounts: {
        id: { initialize, renderButton },
      },
    };

    const googleLogin = jest.fn().mockResolvedValue({
      success: true,
      data: { id: '1', email: 'abid@example.com', role: 'user' },
    });
    const showToast = jest.fn();
    const onSuccess = jest.fn();

    render(
      <AuthContext.Provider value={{ googleLogin }}>
        <UIContext.Provider value={{ showToast }}>
          <GoogleSignInButton onSuccess={onSuccess} />
        </UIContext.Provider>
      </AuthContext.Provider>
    );

    expect(initialize).toHaveBeenCalledWith(
      expect.objectContaining({
        client_id: GOOGLE_CLIENT_ID,
      })
    );
    expect(renderButton).toHaveBeenCalled();

    await act(async () => {
      await capturedCallback({ credential: 'mock-google-id-token' });
    });

    expect(googleLogin).toHaveBeenCalledWith('mock-google-id-token');
    expect(showToast).toHaveBeenCalledWith('Signed in with Google!', 'success');
    expect(onSuccess).toHaveBeenCalled();
  });
});
