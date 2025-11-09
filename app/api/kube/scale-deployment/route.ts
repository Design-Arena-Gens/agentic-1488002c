import { NextRequest, NextResponse } from 'next/server';
import { demoScaleDeployment, isDemo } from '@/lib/demo';
import { kubeRequest } from '@/lib/kube/server-client';

export async function POST(req: NextRequest) {
  const { cluster, namespace, name, replicas } = await req.json();
  if (isDemo(cluster)) {
    await demoScaleDeployment(namespace, name, replicas);
    return NextResponse.json({ ok: true });
  }
  const path = `/apis/apps/v1/namespaces/${namespace}/deployments/${name}/scale`;
  const body = { apiVersion: 'autoscaling/v1', kind: 'Scale', metadata: { name, namespace }, spec: { replicas } };
  await kubeRequest(cluster, path, 'PUT', body);
  return NextResponse.json({ ok: true });
}
