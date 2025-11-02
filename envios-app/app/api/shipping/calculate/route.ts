import { NextResponse } from 'next/server';
import { exchangeRates, calculateShippingCost, calculateTaxes } from '@/lib/data';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amount, currency } = body;

    if (!amount || !currency) {
      return NextResponse.json(
        { error: 'Missing amount or currency' },
        { status: 400 }
      );
    }

    let convertedAmount = amount;
    let exchangeRate = 1;

    if (currency === 'PEN') {
      exchangeRate = exchangeRates.PEN_TO_COP;
      convertedAmount = amount * exchangeRate;
    } else {
      exchangeRate = exchangeRates.COP_TO_PEN;
    }

    const shippingCost = calculateShippingCost(amount, currency);
    const taxes = calculateTaxes(convertedAmount, 'COP');
    const totalCost = amount + shippingCost + (currency === 'PEN' ? taxes / exchangeRates.PEN_TO_COP : taxes);

    return NextResponse.json({
      amount,
      currency,
      convertedAmount,
      exchangeRate,
      shippingCost,
      taxes: currency === 'PEN' ? taxes / exchangeRates.PEN_TO_COP : taxes,
      totalCost,
    });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  }
}
