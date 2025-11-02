'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { getCurrentUser } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';
import { ShippingCalculation } from '@/types';

export default function NewShippingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState<'PEN' | 'COP'>('PEN');
  const [calculation, setCalculation] = useState<ShippingCalculation | null>(null);

  const [recipient, setRecipient] = useState({
    name: '',
    document: '',
    phone: '',
    address: '',
    city: '',
    accountNumber: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      router.push('/auth/login');
    }
  }, [router]);

  const calculateCost = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      setErrors({ amount: 'Ingresa un monto válido' });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/shipping/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: parseFloat(amount),
          currency,
        }),
      });

      const data = await response.json();
      setCalculation(data);
      setStep(2);
    } catch {
      setErrors({ amount: 'Error al calcular el costo' });
    } finally {
      setLoading(false);
    }
  };

  const validateRecipient = () => {
    const newErrors: Record<string, string> = {};

    if (!recipient.name.trim()) newErrors.name = 'El nombre es requerido';
    if (!recipient.document.trim()) newErrors.document = 'El documento es requerido';
    if (!recipient.phone.trim()) newErrors.phone = 'El teléfono es requerido';
    if (!recipient.address.trim()) newErrors.address = 'La dirección es requerida';
    if (!recipient.city.trim()) newErrors.city = 'La ciudad es requerida';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateRecipient() || !calculation) return;

    setLoading(true);
    const user = getCurrentUser();

    try {
      const response = await fetch('/api/shipping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          recipient,
          amount: calculation.amount,
          currency: calculation.currency,
          convertedAmount: calculation.convertedAmount,
          shippingCost: calculation.shippingCost,
          taxes: calculation.taxes,
          totalCost: calculation.totalCost,
        }),
      });

      const shipping = await response.json();
      router.push(`/envio/${shipping.id}/pago`);
    } catch (error) {
      alert('Error al crear el envío');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Nuevo Envío
          </h1>
          <p className="text-gray-600">
            Completa los datos para realizar tu envío a Colombia
          </p>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step >= s
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      step > s ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-sm text-gray-600">Calcular Costo</span>
            <span className="text-sm text-gray-600">Datos Destinatario</span>
            <span className="text-sm text-gray-600">Confirmar</span>
          </div>
        </div>

        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Paso 1: Calcular Costo de Envío</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Moneda
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setCurrency('PEN')}
                    className={`p-4 border-2 rounded-lg font-medium transition-all ${
                      currency === 'PEN'
                        ? 'border-blue-600 bg-blue-50 text-blue-600'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    🇵🇪 Soles Peruanos (PEN)
                  </button>
                  <button
                    onClick={() => setCurrency('COP')}
                    className={`p-4 border-2 rounded-lg font-medium transition-all ${
                      currency === 'COP'
                        ? 'border-blue-600 bg-blue-50 text-blue-600'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    🇨🇴 Pesos Colombianos (COP)
                  </button>
                </div>
              </div>

              <Input
                label="Monto a Enviar"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                error={errors.amount}
                required
              />

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 mb-2">
                  Información de Costos
                </h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Costo de envío según el monto</li>
                  <li>• Impuestos (19% IVA Colombia)</li>
                  <li>• Conversión de moneda en tiempo real</li>
                </ul>
              </div>

              <Button
                onClick={calculateCost}
                className="w-full"
                size="lg"
                disabled={loading}
              >
                {loading ? 'Calculando...' : 'Calcular Costo'}
              </Button>
            </CardContent>
          </Card>
        )}

        {step === 2 && calculation && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Resumen de Costos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Monto a enviar</span>
                  <span className="font-semibold">
                    {formatCurrency(calculation.amount, calculation.currency)}
                  </span>
                </div>
                {calculation.currency === 'PEN' && (
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">
                      Conversión a COP (1 PEN = {calculation.exchangeRate.toFixed(2)} COP)
                    </span>
                    <span className="font-semibold">
                      {formatCurrency(calculation.convertedAmount, 'COP')}
                    </span>
                  </div>
                )}
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Costo de envío</span>
                  <span className="font-semibold">
                    {formatCurrency(calculation.shippingCost, calculation.currency)}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Impuestos (19%)</span>
                  <span className="font-semibold">
                    {formatCurrency(calculation.taxes, calculation.currency)}
                  </span>
                </div>
                <div className="flex justify-between py-3 bg-blue-50 -mx-6 px-6 rounded-lg">
                  <span className="text-lg font-bold text-gray-900">Total a Pagar</span>
                  <span className="text-lg font-bold text-blue-600">
                    {formatCurrency(calculation.totalCost, calculation.currency)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Paso 2: Datos del Destinatario</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  label="Nombre Completo"
                  value={recipient.name}
                  onChange={(e) => setRecipient({ ...recipient, name: e.target.value })}
                  placeholder="María García"
                  error={errors.name}
                  required
                />

                <Input
                  label="Documento de Identidad"
                  value={recipient.document}
                  onChange={(e) => setRecipient({ ...recipient, document: e.target.value })}
                  placeholder="1234567890"
                  error={errors.document}
                  required
                />

                <Input
                  label="Teléfono"
                  value={recipient.phone}
                  onChange={(e) => setRecipient({ ...recipient, phone: e.target.value })}
                  placeholder="+57 300 123 4567"
                  error={errors.phone}
                  required
                />

                <Input
                  label="Dirección"
                  value={recipient.address}
                  onChange={(e) => setRecipient({ ...recipient, address: e.target.value })}
                  placeholder="Calle 123 #45-67"
                  error={errors.address}
                  required
                />

                <Input
                  label="Ciudad"
                  value={recipient.city}
                  onChange={(e) => setRecipient({ ...recipient, city: e.target.value })}
                  placeholder="Bogotá"
                  error={errors.city}
                  required
                />

                <Input
                  label="Número de Cuenta (Opcional)"
                  value={recipient.accountNumber}
                  onChange={(e) => setRecipient({ ...recipient, accountNumber: e.target.value })}
                  placeholder="1234567890"
                />

                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="flex-1"
                  >
                    Atrás
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    className="flex-1"
                    disabled={loading}
                  >
                    {loading ? 'Procesando...' : 'Continuar al Pago'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
