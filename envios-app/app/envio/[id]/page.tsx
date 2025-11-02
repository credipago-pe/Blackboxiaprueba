'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Timeline } from '@/components/ui/Timeline';
import { Shipping } from '@/types';
import { formatCurrency, formatDate, getStatusColor, getStatusLabel } from '@/lib/utils';

export default function ShippingDetailPage() {
  const params = useParams();
  const [shipping, setShipping] = useState<Shipping | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShipping = async () => {
      try {
        const response = await fetch(`/api/shipping?id=${params.id}`);
        const data = await response.json();
        setShipping(data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchShipping();
  }, [params.id]);

  const handleDownloadReceipt = () => {
    alert('Función de descarga de comprobante - En producción generaría un PDF');
  };

  const simulateStatusUpdate = async () => {
    if (!shipping) return;

    const statusFlow: Record<string, string> = {
      pending_payment: 'payment_confirmed',
      payment_confirmed: 'in_transit',
      in_transit: 'customs',
      customs: 'delivered',
    };

    const nextStatus = statusFlow[shipping.currentStatus];
    if (!nextStatus) return;

    try {
      const response = await fetch('/api/shipping', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: shipping.id,
          status: nextStatus,
        }),
      });

      const updatedShipping = await response.json();
      setShipping(updatedShipping);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!shipping) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Envío no encontrado</p>
          <Link href="/dashboard">
            <Button>Volver al Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Seguimiento de Envío
            </h1>
            <p className="text-gray-600">
              ID: {shipping.id}
            </p>
          </div>
          <Badge className={getStatusColor(shipping.currentStatus)} >
            {getStatusLabel(shipping.currentStatus)}
          </Badge>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Estado del Envío</CardTitle>
              </CardHeader>
              <CardContent>
                <Timeline
                  statusHistory={shipping.statusHistory}
                  currentStatus={shipping.currentStatus}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Información del Destinatario</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Nombre</p>
                    <p className="font-semibold text-gray-900">{shipping.recipient.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Documento</p>
                    <p className="font-semibold text-gray-900">{shipping.recipient.document}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Teléfono</p>
                    <p className="font-semibold text-gray-900">{shipping.recipient.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Ciudad</p>
                    <p className="font-semibold text-gray-900">{shipping.recipient.city}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-sm text-gray-600 mb-1">Dirección</p>
                    <p className="font-semibold text-gray-900">{shipping.recipient.address}</p>
                  </div>
                  {shipping.recipient.accountNumber && (
                    <div className="md:col-span-2">
                      <p className="text-sm text-gray-600 mb-1">Número de Cuenta</p>
                      <p className="font-semibold text-gray-900">{shipping.recipient.accountNumber}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Resumen Financiero</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Monto</span>
                  <span className="font-semibold">
                    {formatCurrency(shipping.amount, shipping.currency)}
                  </span>
                </div>

                {shipping.convertedAmount && (
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">Conversión</span>
                    <span className="font-semibold">
                      {formatCurrency(shipping.convertedAmount, 'COP')}
                    </span>
                  </div>
                )}

                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Envío</span>
                  <span className="font-semibold">
                    {formatCurrency(shipping.shippingCost, shipping.currency)}
                  </span>
                </div>

                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Impuestos</span>
                  <span className="font-semibold">
                    {formatCurrency(shipping.taxes, shipping.currency)}
                  </span>
                </div>

                <div className="flex justify-between py-3 bg-blue-50 -mx-6 px-6 rounded-lg">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-lg font-bold text-blue-600">
                    {formatCurrency(shipping.totalCost, shipping.currency)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Detalles</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Referencia de Pago</p>
                  <p className="font-mono font-semibold text-gray-900">
                    {shipping.paymentReference}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Fecha de Creación</p>
                  <p className="font-semibold text-gray-900">
                    {formatDate(shipping.createdAt)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Última Actualización</p>
                  <p className="font-semibold text-gray-900">
                    {formatDate(shipping.updatedAt)}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 space-y-3">
                {shipping.currentStatus === 'delivered' && (
                  <Button
                    onClick={handleDownloadReceipt}
                    className="w-full"
                    size="lg"
                  >
                    📄 Descargar Comprobante
                  </Button>
                )}

                {shipping.currentStatus !== 'delivered' && (
                  <Button
                    onClick={simulateStatusUpdate}
                    variant="outline"
                    className="w-full"
                    size="lg"
                  >
                    🔄 Simular Actualización
                  </Button>
                )}

                <Link href="/dashboard" className="block">
                  <Button variant="ghost" className="w-full">
                    Volver al Dashboard
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">🔔</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Notificaciones Activas
                  </h4>
                  <p className="text-sm text-gray-600">
                    Recibirás actualizaciones automáticas sobre el estado de tu envío
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
