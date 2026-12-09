import type { Order, OrderStatus } from "../types/order.types.js";
import { groupBy } from "../utils/groupBy.js";
function calculateOrderTotal(order: Order): number {
  return order.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
}

function calculateRevenue(orders: Order[]): number {
  return orders
    .filter((order) => order.status === "completed")
    .reduce(
      (totalRevenue, order) => totalRevenue + calculateOrderTotal(order),
      0,
    );
}

function countOrdersByStatus(orders: Order[]) {
  const statusCounts: Record<OrderStatus, number> = {
    completed: 0,
    pending: 0,
    cancelled: 0,
  };

  orders.forEach((order: Order) => {
    if (statusCounts.hasOwnProperty(order.status)) {
      statusCounts[order.status]++;
    }
  });

  return statusCounts;
}

function calculateCustomerSpending(
  orders: Order[],
): Record<string, { customerName: string; total: number }> {
  return orders
    .filter((order) => order.status === "completed")
    .reduce(
      (spending, order) => {
        const customerId = order.customer.id;
        const total = calculateOrderTotal(order);

        const current = spending[customerId];

        spending[customerId] = {
          customerName: order.customer.name,
          total: (current?.total ?? 0) + total,
        };

        return spending;
      },
      {} as Record<string, { customerName: string; total: number }>,
    );
}

type CustomerSpending = {
  customerName: string;
  total: number;
};

function getHighestSpendingCustomer(
  spending: Record<string, CustomerSpending>,
): CustomerSpending | null {
  const customers = Object.values(spending);

  if (customers.length === 0) {
    return null;
  }

  return customers.reduce((highest, current) =>
    current.total > highest.total ? current : highest,
  );
}

type ProductSales = {
  sku: string;
  name: string;
  quantity: number;
};

function getBestSellingProduct(orders: Order[]): ProductSales | null {
  const productSales: Record<string, ProductSales> = {};

  orders.forEach((order) => {
    order.items.forEach((item) => {
      const product = productSales[item.sku];

      if (!product) {
        productSales[item.sku] = {
          sku: item.sku,
          name: item.name,
          quantity: item.quantity,
        };
      } else {
        product.quantity += item.quantity;
      }
    });
  });

  const products = Object.values(productSales);

  if (products.length === 0) {
    return null;
  }

  return products.reduce((best, current) =>
    current.quantity > best.quantity ? current : best,
  );
}

function calculateAverageOrderValue(orders: Order[]): number {
  const completedOrders = orders.filter(
    (order) => order.status === "completed",
  );

  return completedOrders.length > 0
    ? calculateRevenue(orders) / completedOrders.length
    : 0;
}

function sortOrdersByTotal(orders: Order[]): Order[] {
  return [...orders].sort(
    (a, b) => calculateOrderTotal(b) - calculateOrderTotal(a),
  );
}

function filterOrdersByStatus(orders: Order[], status: OrderStatus): Order[] {
  return orders.filter((order) => order.status === status);
}
function filterOrdersByCustomer(orders: Order[], customerId: string): Order[] {
  return orders.filter((order) => order.customer.id === customerId);
}

function filterOrdersByDateRange(
  orders: Order[],
  startDate: string,
  endDate: string,
): Order[] {
  const start = new Date(startDate);
  const end = new Date(endDate);

  return orders.filter((order) => {
    const orderDate = new Date(order.createdAt);
    return orderDate >= start && orderDate <= end;
  });
}
//Generic function to group orders by status
function groupOrdersByStatus(orders: Order[]) {
  return groupBy(orders, (order) => order.status);
}

export {
  calculateOrderTotal,
  calculateRevenue,
  countOrdersByStatus,
  calculateCustomerSpending,
  getHighestSpendingCustomer,
  getBestSellingProduct,
  calculateAverageOrderValue,
  sortOrdersByTotal,
  filterOrdersByStatus,
  filterOrdersByCustomer,
  filterOrdersByDateRange,
  groupOrdersByStatus,
};
