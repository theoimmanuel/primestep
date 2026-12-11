import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'data-analytics-dashboard',
    timestamp: new Date().toISOString(),
  });
}
