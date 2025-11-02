import { NextResponse } from 'next/server';
import { shippings } from '@/lib/data';
import { generateId } from '@/lib/utils';
import { Shipping, ShippingStatusInfo } from '@/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  const id = searchParams.get('id');

  if (id) {
    const shipping = shippings.find(s => s.id === id);
    if (!shipping) {
      return NextResponse.json(
        { error: 'Shipping not found' },
        { status: 404 }
      );
    }
    return NextResponse.json(shipping);
  }

  if (userId) {
    const userShippings = shippings.filter(s => s.userId === userId);
    return NextResponse.json(userShippings);
  }

  return NextResponse.json(shippings);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      userId,
      recipient,
      amount,
      currency,
      convertedAmount,
      shippingCost,
      taxes,
      totalCost,
    } = body;

    if (!userId || !recipient || !amount || !currency) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const initialStatus: ShippingStatusInfo = {
      status: 'pending_payment',
      label: 'Pendiente de Pago',
      description: 'Esperando confirmación de pago',
      timestamp: new Date().toISOString(),
    };

    const newShipping: Shipping = {
      id: generateId(),
      userId,
      recipient,
      amount,
      currency,
      convertedAmount,
      shippingCost,
      taxes,
      totalCost,
      currentStatus: 'pending_payment',
      statusHistory: [initialStatus],
      paymentReference: `REF-${generateId().substring(0, 10).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    shippings.push(newShipping);

    return NextResponse.json(newShipping, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    const shipping = shippings.find(s => s.id === id);
    if (!shipping) {
      return NextResponse.json(
        { error: 'Shipping not found' },
        { status: 404 }
      );
    }

    const statusLabels: Record<string, { label: string; description: string; estimatedDays?: number }> = {
      payment_confirmed: {
        label: 'Pago Confirmado',
        description: 'Tu pago ha sido confirmado',
        estimatedDays: 1,
      },
      in_transit: {
        label: 'En Tránsito',
        description: 'Tu envío está en camino',
        estimatedDays: 5,
      },
      customs: {
        label: 'En Aduana',
        description: 'Tu envío está en proceso de aduana',
        estimatedDays: 2,
      },
      delivered: {
        label: 'Entregado',
        description: 'Tu envío ha sido entregado',
      },
    };

    const statusInfo = statusLabels[status];
    if (!statusInfo) {
      return NextResponse.json(
        { error: 'Invalid status' },
        { status: 400 }
      );
    }

    const newStatusInfo: ShippingStatusInfo = {
      status,
      label: statusInfo.label,
      description: statusInfo.description,
      timestamp: new Date().toISOString(),
      estimatedDays: statusInfo.estimatedDays,
    };

    shipping.currentStatus = status;
    shipping.statusHistory.push(newStatusInfo);
    shipping.updatedAt = new Date().toISOString();

    return NextResponse.json(shipping);
  } catch {
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  }
}
