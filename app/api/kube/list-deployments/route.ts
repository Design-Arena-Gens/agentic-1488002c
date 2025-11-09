import { NextRequest, NextResponse } from 'next/server';
import { demoListDeployments, isDemo } from '@/lib/demo';
import { apiPath, kubeRequest } from '@/lib/kube/server-client';

export async function POST(req: NextRequest) {
  const { cluster, namespace } = await req.json();
  if (isDemo(cluster)) {
    const items = await demoListDeployments(namespace);
    return NextResponse.json(items);
  }
  const data = await kubeRequest<any>(cluster, apiPath('deployments', namespace));
  return NextResponse.json(data.items ?? []);
}
