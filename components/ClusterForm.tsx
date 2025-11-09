"use client";

import { useState } from 'react';
import { createCluster, listClusters } from '@/lib/store';

export default function ClusterForm() {
  const [name, setName] = useState("");
  const [apiServer, setApiServer] = useState("");
  const [token, setToken] = useState("");
  const [insecure, setInsecure] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    createCluster({ name, apiServer, token, insecureSkipTlsVerify: insecure });
    setName("");
    setApiServer("");
    setToken("");
    setMessage("Cluster saved locally.");
  }

  function loadDemo() {
    createCluster({ name: 'Demo Cluster', apiServer: 'demo://cluster', token: 'demo', insecureSkipTlsVerify: true, isDemo: true });
    setMessage('Demo cluster added.');
  }

  const clusters = listClusters();

  return (
    <div className="card">
      <h3 className="font-medium mb-3">Add Cluster</h3>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="label">Name</label>
          <input className="input" value={name} onChange={e => setName(e.target.value)} required />
        </div>
        <div>
          <label className="label">API Server URL</label>
          <input className="input" value={apiServer} onChange={e => setApiServer(e.target.value)} placeholder="https://10.0.0.1:6443" required />
        </div>
        <div>
          <label className="label">Bearer Token</label>
          <input className="input" value={token} onChange={e => setToken(e.target.value)} placeholder="eyJhbGci..." required />
        </div>
        <div className="flex items-center gap-2">
          <input id="insecure" type="checkbox" checked={insecure} onChange={e => setInsecure(e.target.checked)} />
          <label htmlFor="insecure" className="text-sm text-neutral-300">Insecure (skip TLS verify)</label>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-primary" type="submit">Save</button>
          <button className="btn" type="button" onClick={loadDemo}>Add Demo Cluster</button>
        </div>
        {message && <p className="text-sm text-brand-300">{message}</p>}
      </form>

      <div className="mt-6">
        <h4 className="font-medium mb-2">Saved Clusters</h4>
        <ul className="text-sm text-neutral-300 space-y-1">
          {clusters.map(c => (
            <li key={c.id} className="flex items-center justify-between">
              <span>{c.name} {c.isDemo && <em className="text-xs text-neutral-400">(demo)</em>}</span>
              <a className="btn" href={`/clusters/${c.id}`}>Open</a>
            </li>
          ))}
          {clusters.length === 0 && <li className="text-neutral-500">No clusters yet.</li>}
        </ul>
      </div>
    </div>
  );
}
