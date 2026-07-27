import { NextRequest, NextResponse } from 'next/server';
import { parseHtml, AuditReport } from '@/lib/parser';

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get('url');

  if (!url) {
    return NextResponse.json(
      { error: 'Missing "url" query parameter' },
      { status: 400 }
    );
  }

  try {
    // Validate URL format
    new URL(url);
  } catch (e) {
    return NextResponse.json(
      { error: 'Invalid URL format' },
      { status: 400 }
    );
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10-second timeout

  const startTime = Date.now();
  let response: Response;

  try {
    response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'PagePulse-Auditor/1.0',
      },
    });
  } catch (error: any) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      return NextResponse.json({ error: 'Request timed out' }, { status: 504 });
    }
    return NextResponse.json({ error: 'Failed to fetch URL' }, { status: 500 });
  }

  clearTimeout(timeoutId);
  const responseTime = Date.now() - startTime;

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('text/html')) {
    return NextResponse.json(
      { error: 'Target URL did not return an HTML response' },
      { status: 400 }
    );
  }

  const html = await response.text();
  const parsedData = parseHtml(html);

  const report: AuditReport = {
    httpStatus: response.status,
    responseTime,
    ...parsedData,
  };

  return NextResponse.json(report);
}
