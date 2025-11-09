"use client";

import ClusterForm from '@/components/ClusterForm';
import { listClusters } from '@/lib/store';

export default function ClustersPage() {
  const clusters = listClusters();
  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="font-medium mb-2">Clusters</h2>
        <p className="text-sm text-neutral-300">Manage and connect to your on-prem clusters. Clusters are stored in your browser and never sent to the server.</p>
      </div>
      <ClusterForm />
      <div className="card">
        <h3 className="font-medium mb-3">All Clusters</h3>
        <ul className="text-sm text-neutral-300 space-y-2">
          {clusters.map(c => (
            <li key={c.id} className="flex items-center justify-between">
              <div>
                <div className="font-medium">{c.name}</div>
                <div className="text-xs text-neutral-400">{c.apiServer}</div>
              </div>
              <a className="btn" href={`/clusters/${c.id}`}>Open</a>
            </li>
          ))}
          {clusters.length === 0 && <li className="text-neutral-500">No clusters added.</li>}
        </ul>
      </div>
    </div>
  );
}
