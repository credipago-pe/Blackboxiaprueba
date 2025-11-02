'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { getCurrentUser } from '@/lib/data';
import { Shipping } from '@/types';
import { formatCurrency, formatDate, getStatusColor, getStatusLabel } from '@/lib/utils';

export default function HistorialPage() {
  const router = useRouter();
  const [shippings, setShippings] = useState<Shipping[]>([]);
  const [filteredShippings, setFilteredShippings] = useState<Shipping[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      router.push('/auth/login');
      return;
    }

    const loadData = async () => {
      try {
        const res = await fetch(`/api/shipping?userId=${user.id}`);
        const data = await res.json();
        setShippings(data);
        setFilteredShippings(data);
      } catch {
        // Error handled
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [router]);

  useEffect(() => {
    let filtered = shippings;

    if (searchTerm) {
      filtered = filtered.filter(
        s =>
          s.recipient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.recipient.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.paymentReference?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(s => s.currentStatus === statusFilter);
    }

    setFilteredShippings(filtered);
  }, [searchTerm, statusFilter, shippings]);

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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Historial de Envíos
          </h1>
          <p className="text-gray-600">
            Revisa todos tus envíos realizados
          </p>
        </div>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Buscar por nombre, ciudad o referencia..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Todos los estados</option>
                <option value="pending_payment">Pendiente de Pago</option>
                <option value="payment_confirmed">Pago Confirmado</option>
                <option value="in_transit">En Tránsito</option>
                <option value="customs">En Aduana</option>
                <option value="delivered">Entregado</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {filteredShippings.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📭</span>
                </div>
                <p className="text-gray-600 mb-4">
                  {searchTerm || statusFilter !== 'all'
                    ? 'No se encontraron envíos con los filtros aplicados'
                    : 'No tienes envíos aún'}
                </p>
                {!searchTerm && statusFilter === 'all' && (
                  <Link href="/envio/nuevo">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                      Crear Primer Envío
                    </button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredShippings.map((shipping) => (
              <Link key={shipping.id} href={`/envio/${shipping.id}`}>
                <Card hover>
                  <CardContent className="pt-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="text-xl">📦</span>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-gray-900">
                              {shipping.recipient.name}
                            </h3>
                            <Badge className={getStatusColor(shipping.currentStatus)}>
                              {getStatusLabel(shipping.currentStatus)}
                            </Badge>
                          </div>

                          <p className="text-sm text-gray-600 mb-1">
                            {shipping.recipient.city} • {shipping.recipient.phone}
                          </p>

                          <p className="text-xs text-gray-500">
                            Ref: {shipping.paymentReference} • {formatDate(shipping.createdAt)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:justify-end gap-4 md:gap-8">
                        <div className="text-right">
                          <p className="text-sm text-gray-600 mb-1">Monto Total</p>
                          <p className="text-xl font-bold text-gray-900">
                            {formatCurrency(shipping.totalCost, shipping.currency)}
                          </p>
                        </div>

                        <div className="text-blue-600">
                          <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {filteredShippings.length > 0 && (
          <div className="mt-6 text-center text-sm text-gray-600">
            Mostrando {filteredShippings.length} de {shippings.length} envíos
          </div>
        )}
      </div>
    </div>
  );
}
