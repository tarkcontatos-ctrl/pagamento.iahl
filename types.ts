
export enum PaymentMethod {
  CREDIT_CARD = 'credit_card',
  PIX = 'pix',
  BOLETO = 'boleto',
  PAYPAL = 'paypal'
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface OrderDetails {
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}
