import React from 'react';

export default function ServiceBlock({ title, description }: { title: string; description: string }) {
  return (
    <div className="p-6 bg-slate-800 rounded-lg shadow">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-slate-300 text-sm">{description}</p>
    </div>
  );
}
