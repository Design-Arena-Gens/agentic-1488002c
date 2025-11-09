import Link from 'next/link';

export default function Page() {
  return (
    <div className="space-y-6">
      <section className="grid md:grid-cols-3 gap-4">
        <div className="card">
          <h2 className="font-medium mb-2">Get started</h2>
          <p className="text-sm text-neutral-300 mb-4">Register a cluster or use demo mode.</p>
          <div className="flex gap-2">
            <Link className="btn btn-primary" href="/clusters">Clusters</Link>
            <Link className="btn" href="/docs">Docs</Link>
          </div>
        </div>
        <div className="card">
          <h2 className="font-medium mb-2">Workloads</h2>
          <p className="text-sm text-neutral-300 mb-4">View and manage Deployments, Pods, and more.</p>
          <Link className="btn" href="/workloads">Open</Link>
        </div>
        <div className="card">
          <h2 className="font-medium mb-2">Networking</h2>
          <p className="text-sm text-neutral-300 mb-4">Manage Services and Ingress.</p>
          <Link className="btn" href="/networking">Open</Link>
        </div>
      </section>
      <section className="card">
        <h2 className="font-medium mb-2">Demo mode</h2>
        <p className="text-sm text-neutral-300">
          This deployment runs in demo mode by default. Use the UI to explore features
          without connecting to a live cluster. To connect real clusters, provide a kubeconfig or
          API server and token on the Clusters page.
        </p>
      </section>
    </div>
  );
}
