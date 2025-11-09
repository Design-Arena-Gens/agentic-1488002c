"use client";

import Link from 'next/link';
import { listClusters } from '@/lib/store';

export default function WorkloadsPage() {
  const clusters = listClusters();
  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="font-medium mb-2">Workloads</h2>
        <p className="text-sm text-neutral-300">Select a cluster to manage Deployments and Pods.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        {clusters.map(c => (
          <div key={c.id} className="card">
            <div className="font-medium mb-1">{c.name}</div>
            <div className="text-xs text-neutral-400 mb-3">{c.apiServer}</div>
            <Link className="btn" href={`/clusters/${c.id}`}>Open</Link>
          </div>
        ))}
      </div>
      {clusters.length === 0 && <div className="card text-neutral-400 text-sm">No clusters added yet.</div>}
    </div>
  );
}
