import { NextRequest, NextResponse } from 'next/server';
import { demoListPods, isDemo } from '@/lib/demo';
import { apiPath, kubeRequest } from '@/lib/kube/server-client';

export async function POST(req: NextRequest) {
  const { cluster, namespace } = await req.json();
  if (isDemo(cluster)) {
    const items = await demoListPods(namespace);
    return NextResponse.json(items);
  }
  const data = await kubeRequest<any>(cluster, apiPath('pods', namespace));
  return NextResponse.json(data.items ?? []);
}
