'use client';

import React, { useContext, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AuthContext } from '../context/AuthContext';
import { UIContext } from '../context/UIContext';

export default function ProtectedRoute({ children, requiredRole }) {
  const { isLoggedIn, user } = useContext(AuthContext);
  const { openAuthModal } = useContext(UIContext);
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn) {
      openAuthModal();
    } else if (
      (requiredRole === 'admin' && user?.role !== 'admin') ||
      (requiredRole === 'user' && user?.role === 'visitor')
    ) {
      router.replace('/');
    }
  }, [isLoggedIn, user, requiredRole, openAuthModal, router]);

  if (!isLoggedIn) {
    return null;
  }

  if (requiredRole === 'admin' && user?.role !== 'admin') {
    return null;
  }

  if (requiredRole === 'user' && user?.role === 'visitor') {
    return null;
  }

  return children;
}
