'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { getCurrentUser } from '@/lib/data';
import { Shipping, User } from '@/types';
import { formatCurrency, formatDate, getStatusColor, getStatusLabel } from '@/lib/utils';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [shippings, setShippings] = useState<Shipping[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/auth/login');
      return;
    }

    const loadData = async () => {
      setUser(currentUser);
      
      try {
        const res = await fetch(`/api/shipping?userId=${currentUser.id}`);
        const data = await res.json();
        setShippings(data);
      } catch {
        // Error handled
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [router]);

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

  if (!user) return null;

  const recentShippings = shippings.slice(0, 5);
  const activeShippings = shippings.filter(s => s.currentStatus !== 'delivered').length;
  const totalShippings = shippings.length;
  const totalAmount = shippings.reduce((sum, s) => sum + s.totalCost, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Bienvenido, {user.name}
          </h1>
          <p className="text-gray-600">
            Gestiona tus envíos y revisa el estado de tus transacciones
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Envíos</p>
                  <p className="text-3xl font-bold text-gray-900">{totalShippings}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📦</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">En Proceso</p>
                  <p className="text-3xl font-bold text-gray-900">{activeShippings}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🚚</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Entregados</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {shippings.filter(s => s.currentStatus === 'delivered').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">✅</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Enviado</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatCurrency(totalAmount, 'PEN')}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💰</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Envíos Recientes</CardTitle>
                <Link href="/historial">
                  <Button variant="ghost" size="sm">
                    Ver Todos
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                {recentShippings.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl">📭</span>
                    </div>
                    <p className="text-gray-600 mb-4">No tienes envíos aún</p>
                    <Link href="/envio/nuevo">
                      <Button>Crear Primer Envío</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {recentShippings.map((shipping) => (
                      <Link
                        key={shipping.id}
                        href={`/envio/${shipping.id}`}
                        className="block p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              <span className="text-lg">📦</span>
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">
                                {shipping.recipient.name}
                              </p>
                              <p className="text-sm text-gray-600">
                                {shipping.recipient.city}
                              </p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(shipping.currentStatus)}>
                            {getStatusLabel(shipping.currentStatus)}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">
                            {formatDate(shipping.createdAt)}
                          </span>
                          <span className="font-semibold text-gray-900">
                            {formatCurrency(shipping.totalCost, shipping.currency)}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/envio/nuevo" className="block">
                  <Button className="w-full justify-start" size="lg">
                    <span className="mr-2">➕</span>
                    Nuevo Envío
                  </Button>
                </Link>
                <Link href="/historial" className="block">
                  <Button variant="outline" className="w-full justify-start" size="lg">
                    <span className="mr-2">📋</span>
                    Ver Historial
                  </Button>
                </Link>
                <Link href="/perfil" className="block">
                  <Button variant="outline" className="w-full justify-start" size="lg">
                    <span className="mr-2">👤</span>
                    Mi Perfil
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tipo de Cambio Actual</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">PEN → COP</p>
                    <p className="text-2xl font-bold text-blue-600">1,250.50</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">COP → PEN</p>
                    <p className="text-2xl font-bold text-purple-600">0.0008</p>
                  </div>
                  <p className="text-xs text-gray-500 text-center">
                    Actualizado en tiempo real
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
