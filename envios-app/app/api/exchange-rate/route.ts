import { NextResponse } from 'next/server';
import { exchangeRates } from '@/lib/data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const from = searchParams.get('from') as 'PEN' | 'COP';
  const to = searchParams.get('to') as 'PEN' | 'COP';

  if (!from || !to) {
    return NextResponse.json(
      { error: 'Missing from or to currency' },
      { status: 400 }
    );
  }

  let rate = 1;
  if (from === 'PEN' && to === 'COP') {
    rate = exchangeRates.PEN_TO_COP;
  } else if (from === 'COP' && to === 'PEN') {
    rate = exchangeRates.COP_TO_PEN;
  }

  return NextResponse.json({
    from,
    to,
    rate,
    lastUpdated: new Date().toISOString(),
  });
}
