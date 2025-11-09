"use client";

import { useParams } from 'next/navigation';
import { getClusterById } from '@/lib/store';
import { useEffect, useState } from 'react';
import { listNamespaces, listDeployments, listPods, listServices, deletePod, scaleDeployment } from '@/lib/kube/actions';

export default function ClusterDetailPage() {
  const params = useParams<{ id: string }>();
  const cluster = getClusterById(params.id);
  const [namespaces, setNamespaces] = useState<any[]>([]);
  const [deployments, setDeployments] = useState<any[]>([]);
  const [pods, setPods] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [ns, setNs] = useState('default');
  const [loading, setLoading] = useState(false);
  const [replicas, setReplicas] = useState<Record<string, number>>({});
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!cluster) return;
    (async () => {
      setLoading(true);
      const [nss, deps, pds, svcs] = await Promise.all([
        listNamespaces(cluster),
        listDeployments(cluster, ns),
        listPods(cluster, ns),
        listServices(cluster, ns),
      ]);
      setNamespaces(nss);
      setDeployments(deps);
      setPods(pds);
      setServices(svcs);
      setLoading(false);
    })();
  }, [cluster, ns]);

  if (!cluster) return <div className="card">Cluster not found.</div>;

  async function onDeletePod(name: string) {
    setLoading(true);
    await deletePod(cluster!, ns, name);
    const pds = await listPods(cluster!, ns);
    setPods(pds);
    setLoading(false);
    setMessage(`Pod ${name} deleted`);
  }

  async function onScale(depNs: string, depName: string) {
    const desired = replicas[`${depNs}/${depName}`];
    if (desired == null) return;
    setLoading(true);
    await scaleDeployment(cluster!, depNs, depName, desired);
    const deps = await listDeployments(cluster!, ns);
    setDeployments(deps);
    setLoading(false);
    setMessage(`Scaled ${depName} to ${desired}`);
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-medium">{cluster.name}</h2>
            <p className="text-xs text-neutral-400">{cluster.apiServer} {cluster.isDemo && <em>(demo)</em>}</p>
          </div>
          <div>
            <label className="label">Namespace</label>
            <select className="input" value={ns} onChange={e => setNs(e.target.value)}>
              {namespaces.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>
      </div>

      {message && <div className="card text-brand-300 text-sm">{message}</div>}

      <div className="grid md:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="font-medium mb-2">Deployments</h3>
          {deployments.length === 0 && <p className="text-sm text-neutral-400">No deployments.</p>}
          <ul className="space-y-2">
            {deployments.map(d => (
              <li key={d.metadata.name} className="border border-neutral-800 rounded-md p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{d.metadata.name}</div>
                    <div className="text-xs text-neutral-400">replicas: {d.spec.replicas}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      className="input w-24"
                      type="number"
                      placeholder="replicas"
                      value={replicas[`${d.metadata.namespace}/${d.metadata.name}`] ?? d.spec.replicas}
                      onChange={e => setReplicas(prev => ({...prev, [`${d.metadata.namespace}/${d.metadata.name}`]: Number(e.target.value)}))}
                    />
                    <button className="btn" onClick={() => onScale(d.metadata.namespace, d.metadata.name)}>Scale</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3 className="font-medium mb-2">Pods</h3>
          {pods.length === 0 && <p className="text-sm text-neutral-400">No pods.</p>}
          <ul className="space-y-2">
            {pods.map(p => (
              <li key={p.metadata.name} className="border border-neutral-800 rounded-md p-3 flex items-center justify-between">
                <div>
                  <div className="font-medium">{p.metadata.name}</div>
                  <div className="text-xs text-neutral-400">phase: {p.status.phase}</div>
                </div>
                <button className="btn" onClick={() => onDeletePod(p.metadata.name)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3 className="font-medium mb-2">Services</h3>
          {services.length === 0 && <p className="text-sm text-neutral-400">No services.</p>}
          <ul className="space-y-2">
            {services.map(s => (
              <li key={s.metadata.name} className="border border-neutral-800 rounded-md p-3">
                <div className="font-medium">{s.metadata.name}</div>
                <div className="text-xs text-neutral-400">type: {s.spec.type}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {loading && <div className="text-sm text-neutral-400">Loading?</div>}
    </div>
  );
}
