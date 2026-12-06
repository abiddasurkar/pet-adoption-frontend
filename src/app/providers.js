'use client';

import React from 'react';
import { AuthProvider } from '../context/AuthContext';
import { PetsProvider } from '../context/PetsContext';
import { ApplicationsProvider } from '../context/ApplicationsContext';
import { UIProvider } from '../context/UIContext';
import Layout from '../layout/Layout';

export default function Providers({ children }) {
  return (
    <AuthProvider>
      <PetsProvider>
        <ApplicationsProvider>
          <UIProvider>
            <Layout>{children}</Layout>
          </UIProvider>
        </ApplicationsProvider>
      </PetsProvider>
    </AuthProvider>
  );
}
