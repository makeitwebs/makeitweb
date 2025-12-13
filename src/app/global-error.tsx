'use client';
import React from 'react';

export default function GlobalError({ error }: { error: Error }) {
  return (
    <div className="container mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold">Something went wrong</h2>
      <pre className="whitespace-pre-wrap">{error.message}</pre>
    </div>
  );
}
