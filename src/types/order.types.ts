export type OrderStatus = "completed" | "pending" | "cancelled";
export type Customer = {
  id: string;
  name: string;
};
export type OrderItem = {
  sku: string;
  name: string;
  price: number;
  quantity: number;
};
export type Order = {
  id: string;
  customer: Customer;
  status: OrderStatus;
  createdAt: string;
  items: OrderItem[];
};
