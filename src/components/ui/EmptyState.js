'use client';

import React from 'react';

export default function EmptyState({
  icon = '🐾',
  title = 'Nothing found',
  description = 'Try adjusting your filters or check back later.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100 px-6">
      <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4">
        <span className="text-4xl" aria-hidden="true">
          {icon}
        </span>
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
