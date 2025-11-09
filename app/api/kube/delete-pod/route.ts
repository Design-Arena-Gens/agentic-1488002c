import { NextRequest, NextResponse } from 'next/server';
import { demoDeletePod, isDemo } from '@/lib/demo';
import { apiPath, kubeRequest } from '@/lib/kube/server-client';

export async function POST(req: NextRequest) {
  const { cluster, namespace, name } = await req.json();
  if (isDemo(cluster)) {
    await demoDeletePod(namespace, name);
    return NextResponse.json({ ok: true });
  }
  await kubeRequest(cluster, `${apiPath('pods', namespace)}/${name}`, 'DELETE');
  return NextResponse.json({ ok: true });
}
