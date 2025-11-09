import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'On-Prem Kube Manager',
  description: 'Manage on-prem Kubernetes clusters from a web UI',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-950 text-neutral-100">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <header className="flex items-center justify-between py-4">
            <h1 className="text-xl font-semibold">On-Prem Kube Manager</h1>
            <nav className="text-sm text-neutral-300">
              <a href="/" className="hover:text-white mr-4">Dashboard</a>
              <a href="/clusters" className="hover:text-white mr-4">Clusters</a>
              <a href="/workloads" className="hover:text-white mr-4">Workloads</a>
              <a href="/networking" className="hover:text-white">Networking</a>
            </nav>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
