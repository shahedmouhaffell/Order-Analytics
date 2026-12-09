import type { Order } from "../types/order.types.js";
import { getShipmentStatus } from "../services/shipment.service.js";

import {
  calculateRevenue,
  groupOrdersByStatus,
  calculateCustomerSpending,
  getHighestSpendingCustomer as findHighestSpendingCustomer,
  getBestSellingProduct as findBestSellingProduct,
} from "../analytics/order.analytics.js";

import {
  ShipmentNotFoundError,
  UnexpectedError,
} from "../errors/app.errors.js";

class OrderReport {
  // Store valid orders for all report operations.
  private orders: Order[];

  constructor(orders: Order[]) {
    this.orders = orders;
  }

  // Calculate revenue from completed orders only.
  getTotalRevenue(): number {
    return calculateRevenue(this.orders);
  }

  // Group orders according to their status.
  getOrdersByStatus() {
    return groupOrdersByStatus(this.orders);
  }

  // Get spending information for one specific customer.
  getCustomerSpending(customerId: string) {
    const spending = calculateCustomerSpending(this.orders);

    return spending[customerId] ?? null;
  }

  // Get spending information for all customers.
  getAllCustomerSpending() {
    return calculateCustomerSpending(this.orders);
  }

  // Get shipment status for one specific order.
  getShipmentStatusForOrder(orderId: string): Promise<string> {
    return getShipmentStatus(orderId);
  }
  // Return the customer who spent the most.
getHighestSpendingCustomer() {
  const spending = calculateCustomerSpending(this.orders);

  return findHighestSpendingCustomer(spending);
}

// Return the best-selling product by quantity.
getBestSellingProduct() {
  return findBestSellingProduct(this.orders);
}

  // Generate shipment reports for all completed orders.
  async getShipmentReport() {
    // Select completed orders only.
    const completedOrders = this.orders.filter(
      (order) => order.status === "completed",
    );

    // Start all shipment lookups in parallel.
    const shipmentPromises = completedOrders.map((order) =>
      getShipmentStatus(order.id),
    );

    // Wait for all lookups, even if some of them fail.
    const results = await Promise.allSettled(shipmentPromises);

    // Process each shipment result separately.
    return results.map((result, index) => {
      const order = completedOrders[index];

      // Handle an unexpected missing order reference.
      if (!order) {
        return {
          orderId: "unknown",
          errorType: "unexpected" as const,
          error: new UnexpectedError("Order not found in report"),
        };
      }

      // Handle successful shipment lookup.
      if (result.status === "fulfilled") {
        return {
          orderId: order.id,
          status: result.value,
        };
      }

      // Handle a shipment that does not exist.
      if (result.reason instanceof ShipmentNotFoundError) {
        return {
          orderId: order.id,
          errorType: "missing-shipment" as const,
          error: result.reason.message,
        };
      }

      // Handle any other unexpected shipment failure.
      return {
        orderId: order.id,
        errorType: "unexpected" as const,
        error: new UnexpectedError(
          result.reason instanceof Error
            ? result.reason.message
            : "Unknown unexpected failure",
        ).message,
      };
    });
  }
}

export { OrderReport };
