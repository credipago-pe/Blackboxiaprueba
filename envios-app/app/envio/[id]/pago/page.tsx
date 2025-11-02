'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Shipping } from '@/types';
import { formatCurrency } from '@/lib/utils';

export default function PaymentPage() {
  const router = useRouter();
  const params = useParams();
  const [shipping, setShipping] = useState<Shipping | null>(null);
  const [qrCode, setQrCode] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    const fetchShipping = async () => {
      try {
        const response = await fetch(`/api/shipping?id=${params.id}`);
        const data = await response.json();
        setShipping(data);

        const qrResponse = await fetch('/api/payment/generate-qr', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            shippingId: data.id,
            amount: data.totalCost,
            currency: data.currency,
            reference: data.paymentReference,
          }),
        });

        const qrData = await qrResponse.json();
        setQrCode(qrData.qrCode);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchShipping();
  }, [params.id]);

  const handleConfirmPayment = async () => {
    setConfirming(true);

    try {
      await fetch('/api/shipping', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: shipping?.id,
          status: 'payment_confirmed',
        }),
      });

      router.push(`/envio/${shipping?.id}`);
    } catch (error) {
      alert('Error al confirmar el pago');
    } finally {
      setConfirming(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Generando código QR...</p>
        </div>
      </div>
    );
  }

  if (!shipping) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Envío no encontrado</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Realizar Pago
          </h1>
          <p className="text-gray-600">
            Escanea el código QR para completar tu pago
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Código QR de Pago</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-white p-6 rounded-lg border-2 border-gray-200 mb-4">
                {qrCode ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qrCode}
                    alt="QR Code"
                    className="w-full max-w-xs mx-auto"
                  />
                ) : (
                  <div className="w-64 h-64 bg-gray-100 animate-pulse mx-auto"></div>
                )}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-blue-900 mb-2">
                  Referencia de Pago
                </h4>
                <p className="text-2xl font-mono font-bold text-blue-600 text-center">
                  {shipping.paymentReference}
                </p>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <p className="flex items-start">
                  <span className="mr-2">1️⃣</span>
                  Abre tu aplicación bancaria
                </p>
                <p className="flex items-start">
                  <span className="mr-2">2️⃣</span>
                  Escanea el código QR
                </p>
                <p className="flex items-start">
                  <span className="mr-2">3️⃣</span>
                  Confirma el pago por {formatCurrency(shipping.totalCost, shipping.currency)}
                </p>
                <p className="flex items-start">
                  <span className="mr-2">4️⃣</span>
                  Haz clic en &quot;Confirmar Pago&quot; abajo
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Resumen del Envío</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="pb-3 border-b">
                  <h4 className="text-sm text-gray-600 mb-1">Destinatario</h4>
                  <p className="font-semibold text-gray-900">{shipping.recipient.name}</p>
                  <p className="text-sm text-gray-600">{shipping.recipient.city}</p>
                </div>

                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Monto</span>
                  <span className="font-semibold">
                    {formatCurrency(shipping.amount, shipping.currency)}
                  </span>
                </div>

                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Costo de envío</span>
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
              <CardContent className="pt-6">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                  <h4 className="font-semibold text-yellow-900 mb-2">
                    ⚠️ Importante
                  </h4>
                  <p className="text-sm text-yellow-800">
                    Solo confirma el pago después de haber completado la transacción en tu aplicación bancaria.
                  </p>
                </div>

                <Button
                  onClick={handleConfirmPayment}
                  className="w-full"
                  size="lg"
                  disabled={confirming}
                >
                  {confirming ? 'Confirmando...' : 'Confirmar Pago Realizado'}
                </Button>

                <Button
                  variant="ghost"
                  onClick={() => router.push('/dashboard')}
                  className="w-full mt-2"
                >
                  Cancelar
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
