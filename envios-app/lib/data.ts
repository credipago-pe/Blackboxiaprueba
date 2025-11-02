import { User, Shipping, Notification } from '@/types';

// Simulated database
export const users: User[] = [
  {
    id: '1',
    email: 'demo@envios.com',
    name: 'Usuario Demo',
    phone: '+51 999 888 777',
    document: '12345678',
    createdAt: new Date().toISOString(),
  }
];

export const shippings: Shipping[] = [];
export const notifications: Notification[] = [];

// Exchange rates (simulated - in production would come from an API)
export const exchangeRates = {
  PEN_TO_COP: 1250.50, // 1 PEN = 1250.50 COP
  COP_TO_PEN: 0.0008, // 1 COP = 0.0008 PEN
};

// Shipping cost calculation (based on amount)
export function calculateShippingCost(amount: number, currency: 'PEN' | 'COP'): number {
  const baseAmount = currency === 'PEN' ? amount : amount * exchangeRates.COP_TO_PEN;
  
  if (baseAmount <= 100) return 15;
  if (baseAmount <= 500) return 25;
  if (baseAmount <= 1000) return 40;
  if (baseAmount <= 5000) return 75;
  return 100;
}

// Tax calculation (19% IVA Colombia)
export function calculateTaxes(amount: number, currency: 'PEN' | 'COP'): number {
  const taxRate = 0.19;
  return amount * taxRate;
}

// Get current user (simulated session)
export function getCurrentUser(): User | null {
  if (typeof window !== 'undefined') {
    const userId = localStorage.getItem('userId');
    return users.find(u => u.id === userId) || null;
  }
  return null;
}

// Set current user
export function setCurrentUser(userId: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('userId', userId);
  }
}

// Logout
export function logout(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('userId');
  }
}
