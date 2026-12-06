'use client';

import React from 'react';

export default function PetCardSkeleton({ count = 6 }) {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
      aria-label="Loading pets"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-pulse"
        >
          <div className="h-56 bg-gray-200" />
          <div className="p-5 space-y-3">
            <div className="flex justify-between items-center">
              <div className="h-5 bg-gray-200 rounded w-1/2" />
              <div className="h-5 bg-gray-200 rounded-full w-16" />
            </div>
            <div className="h-4 bg-gray-200 rounded w-2/3" />
            <div className="h-3 bg-gray-200 rounded w-full" />
            <div className="h-10 bg-gray-200 rounded-xl w-full mt-4" />
          </div>
        </div>
      ))}
    </div>
  );
}
