'use client';

import React from 'react';

const STATUS_STYLES = {
  available: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  pending: 'bg-amber-100 text-amber-800 border-amber-200',
  adopted: 'bg-purple-100 text-purple-800 border-purple-200',
  fostered: 'bg-sky-100 text-sky-800 border-sky-200',
  not_available: 'bg-gray-100 text-gray-700 border-gray-200',
  approved: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  rejected: 'bg-red-100 text-red-800 border-red-200',
};

export default function StatusBadge({ status }) {
  const normalized = String(status || 'available').toLowerCase();
  const style = STATUS_STYLES[normalized] || STATUS_STYLES.not_available;
  const label = String(status || 'unknown').replace(/_/g, ' ');

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize ${style}`}
    >
      {label}
    </span>
  );
}
