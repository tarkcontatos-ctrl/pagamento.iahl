
import React from 'react';

export const COLORS = {
  primary: '#2563eb', // blue-600
  secondary: '#eff6ff', // blue-50
  accent: '#1e40af', // blue-800
  white: '#ffffff',
  text: '#1e293b', // slate-800
};

export const MOCK_ORDER = {
  items: [
    {
      id: '1',
      name: 'Headphones Premium Wireless',
      price: 899.90,
      quantity: 1,
      image: 'https://picsum.photos/seed/headphones/200/200'
    },
    {
      id: '2',
      name: 'Case de Couro Pro',
      price: 149.00,
      quantity: 1,
      image: 'https://picsum.photos/seed/case/200/200'
    }
  ],
  subtotal: 1048.90,
  shipping: 0.00,
  tax: 52.45,
  total: 1101.35
};
