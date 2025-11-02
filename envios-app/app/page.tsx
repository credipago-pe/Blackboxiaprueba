import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Envíos Rápidos y Seguros
              <br />
              <span className="text-blue-200">de Perú a Colombia</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              La forma más moderna y confiable de enviar dinero y paquetes con seguimiento en tiempo real
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/register">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg">
                  Comenzar Ahora
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg">
                  Iniciar Sesión
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué elegir EnvíosExpress?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Ofrecemos la mejor experiencia en envíos internacionales con tecnología de punta
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card hover>
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">💱</span>
                </div>
                <CardTitle>Conversión en Tiempo Real</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Visualiza el tipo de cambio actualizado entre PEN y COP al instante para tomar mejores decisiones
                </p>
              </CardContent>
            </Card>

            <Card hover>
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">📱</span>
                </div>
                <CardTitle>Pago con QR</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Genera un código QR único para cada envío y paga de forma rápida y segura desde tu móvil
                </p>
              </CardContent>
            </Card>

            <Card hover>
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">📍</span>
                </div>
                <CardTitle>Seguimiento en Tiempo Real</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Rastrea tu envío en cada etapa del proceso con actualizaciones automáticas y tiempos estimados
                </p>
              </CardContent>
            </Card>

            <Card hover>
              <CardHeader>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">🔔</span>
                </div>
                <CardTitle>Notificaciones Automáticas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Recibe alertas instantáneas sobre el estado de tu envío tanto para el remitente como el destinatario
                </p>
              </CardContent>
            </Card>

            <Card hover>
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">📄</span>
                </div>
                <CardTitle>Comprobantes Digitales</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Descarga comprobantes detallados de cada transacción para tu registro y contabilidad
                </p>
              </CardContent>
            </Card>

            <Card hover>
              <CardHeader>
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <CardTitle>Historial Completo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Accede a todo tu historial de envíos con filtros avanzados y estadísticas detalladas
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cómo Funciona
            </h2>
            <p className="text-lg text-gray-600">
              Envía dinero en 4 simples pasos
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Calcula el Costo',
                description: 'Ingresa el monto y visualiza el costo total incluyendo impuestos y envío',
              },
              {
                step: '2',
                title: 'Datos del Destinatario',
                description: 'Completa la información del destinatario en Colombia de forma segura',
              },
              {
                step: '3',
                title: 'Paga con QR',
                description: 'Escanea el código QR generado y realiza el pago desde tu app bancaria',
              },
              {
                step: '4',
                title: 'Rastrea tu Envío',
                description: 'Sigue el progreso en tiempo real hasta la entrega final',
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            ¿Listo para enviar?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Únete a miles de usuarios que confían en EnvíosExpress para sus envíos internacionales
          </p>
          <Link href="/auth/register">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg">
              Crear Cuenta Gratis
            </Button>
          </Link>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            © 2025 EnvíosExpress. Todos los derechos reservados.
          </p>
          <p className="text-xs mt-2 text-gray-500">
            Plataforma segura para envíos internacionales de Perú a Colombia
          </p>
        </div>
      </footer>
    </div>
  );
}
