export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  document: string;
  createdAt: string;
}

export interface Recipient {
  name: string;
  document: string;
  phone: string;
  address: string;
  city: string;
  accountNumber?: string;
}

export type ShippingStatus = 
  | 'pending_payment' 
  | 'payment_confirmed' 
  | 'in_transit' 
  | 'customs' 
  | 'delivered';

export interface ShippingStatusInfo {
  status: ShippingStatus;
  label: string;
  description: string;
  timestamp: string;
  estimatedDays?: number;
}

export interface Shipping {
  id: string;
  userId: string;
  recipient: Recipient;
  amount: number;
  currency: 'PEN' | 'COP';
  convertedAmount?: number;
  shippingCost: number;
  taxes: number;
  totalCost: number;
  currentStatus: ShippingStatus;
  statusHistory: ShippingStatusInfo[];
  paymentQR?: string;
  paymentReference?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExchangeRate {
  from: 'PEN' | 'COP';
  to: 'PEN' | 'COP';
  rate: number;
  lastUpdated: string;
}

export interface ShippingCalculation {
  amount: number;
  currency: 'PEN' | 'COP';
  convertedAmount: number;
  exchangeRate: number;
  shippingCost: number;
  taxes: number;
  totalCost: number;
}

export interface Notification {
  id: string;
  userId: string;
  shippingId: string;
  type: 'status_update' | 'payment_confirmed' | 'delivered';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}
