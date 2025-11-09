import { NextRequest, NextResponse } from 'next/server';
import { demoListNamespaces, isDemo } from '@/lib/demo';
import { apiPath, kubeRequest } from '@/lib/kube/server-client';

export async function POST(req: NextRequest) {
  const { cluster } = await req.json();
  if (isDemo(cluster)) {
    const items = await demoListNamespaces();
    return NextResponse.json(items);
  }
  const data = await kubeRequest<any>(cluster, apiPath('namespaces'));
  const items = (data.items ?? []).map((n: any) => n.metadata.name);
  return NextResponse.json(items);
}
