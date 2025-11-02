import React from 'react';
import { ShippingStatusInfo } from '@/types';
import { formatDate } from '@/lib/utils';

interface TimelineProps {
  statusHistory: ShippingStatusInfo[];
  currentStatus: string;
}

export function Timeline({ statusHistory, currentStatus }: TimelineProps) {
  const allStatuses = [
    'pending_payment',
    'payment_confirmed',
    'in_transit',
    'customs',
    'delivered',
  ];

  const currentIndex = allStatuses.indexOf(currentStatus);

  return (
    <div className="relative">
      {allStatuses.map((status, index) => {
        const statusInfo = statusHistory.find(s => s.status === status);
        const isCompleted = index <= currentIndex;
        const isCurrent = status === currentStatus;

        return (
          <div key={status} className="relative pb-8 last:pb-0">
            {index < allStatuses.length - 1 && (
              <div
                className={`absolute left-4 top-8 w-0.5 h-full ${
                  isCompleted ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            )}

            <div className="relative flex items-start space-x-4">
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                  isCompleted
                    ? 'bg-blue-600 border-blue-600'
                    : 'bg-white border-gray-300'
                }`}
              >
                {isCompleted && (
                  <div className="w-3 h-3 bg-white rounded-full" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4
                    className={`text-sm font-semibold ${
                      isCompleted ? 'text-gray-900' : 'text-gray-500'
                    }`}
                  >
                    {statusInfo?.label || getStatusLabel(status)}
                  </h4>
                  {isCurrent && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                      Actual
                    </span>
                  )}
                </div>

                {statusInfo && (
                  <>
                    <p className="mt-1 text-sm text-gray-600">
                      {statusInfo.description}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {formatDate(statusInfo.timestamp)}
                    </p>
                    {statusInfo.estimatedDays && !isCurrent && (
                      <p className="mt-1 text-xs text-gray-500">
                        Tiempo estimado: {statusInfo.estimatedDays}{' '}
                        {statusInfo.estimatedDays === 1 ? 'día' : 'días'}
                      </p>
                    )}
                  </>
                )}

                {!statusInfo && !isCompleted && (
                  <p className="mt-1 text-sm text-gray-500">Pendiente</p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    pending_payment: 'Pendiente de Pago',
    payment_confirmed: 'Pago Confirmado',
    in_transit: 'En Tránsito',
    customs: 'En Aduana',
    delivered: 'Entregado',
  };
  return labels[status] || status;
}
