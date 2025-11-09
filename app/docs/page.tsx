export default function DocsPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="font-medium mb-2">Documentation</h2>
        <p className="text-sm text-neutral-300">Connect on-prem clusters by adding API server URL and a service account bearer token with sufficient permissions. For isolated networks, run the UI locally or deploy the lightweight agent pattern (future module) behind egress access.</p>
      </div>
      <div className="card">
        <h3 className="font-medium mb-2">Demo mode</h3>
        <p className="text-sm text-neutral-300">Use the Add Demo Cluster button on the Clusters page to explore without a real cluster. Operations will mutate in-memory demo data.</p>
      </div>
    </div>
  );
}
