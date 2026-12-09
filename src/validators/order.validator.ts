import type {
  Customer,
  Order,
  OrderItem,
  OrderStatus,
} from "../types/order.types.js";
import { ValidationError } from "../errors/app.errors.js";
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isOrderStatus(value: unknown): value is OrderStatus {
  return value === "completed" || value === "pending" || value === "cancelled";
}
function isCustomer(value: unknown): value is Customer {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string"
  );
}
function isOrderItem(value: unknown): value is OrderItem {
  return (
    isRecord(value) &&
    typeof value.sku === "string" &&
    typeof value.name === "string" &&
    typeof value.price === "number" &&
    value.price > 0 &&
    Number.isFinite(value.price) &&
    typeof value.quantity === "number" &&
    value.quantity > 0 &&
    Number.isFinite(value.quantity)
  );
}

function isValidDate(value: unknown): value is string {
  return typeof value === "string" && !isNaN(Date.parse(value));
}
function isOrderItemsArray(value: unknown): value is OrderItem[] {
  return Array.isArray(value) && value.every(isOrderItem);
}

function isOrder(value: unknown): value is Order {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    isCustomer(value.customer) &&
    isOrderStatus(value.status) &&
    isValidDate(value.createdAt) &&
    isOrderItemsArray(value.items)
  );
}

export type ValidationResult =
  | {
      success: true;
      data: Order;
    }
  | {
      success: false;
      errors: string[];
    };

function validateOrder(value: unknown): ValidationResult {
  if (!isRecord(value)) {
    return {
      success: false,
      errors: ["Order must be an object"],
    };
  }

  const errors: string[] = [];

  if (typeof value.id !== "string") {
    errors.push("Order id must be a string");
  }
  if (!isCustomer(value.customer)) {
    errors.push("Invalid customer data");
  }
  if (!isOrderStatus(value.status)) {
    errors.push("Invalid order status");
  }
  if (!isValidDate(value.createdAt)) {
    errors.push("Invalid creation date");
  }
  if (!isOrderItemsArray(value.items)) {
    errors.push("Invalid order items");
  }

  if (errors.length > 0) {
    return {
      success: false,
      errors,
    };
  }

  return {
    success: true,
    data: value as Order,
  };
}

function validateOrders(values: unknown): {
  validOrders: Order[];
  invalidOrders: { success: false; errors: string[] }[];
} {
  if (!Array.isArray(values)) {
    throw new ValidationError("Orders must be an array");
  }

  const results = values.map(validateOrder);

  return {
    validOrders: results
      .filter((r): r is { success: true; data: Order } => r.success)
      .map((r) => r.data),

    invalidOrders: results.filter(
      (r): r is { success: false; errors: string[] } => !r.success,
    ),
  };
}

function validateOrdersOrThrow(values: unknown): Order[] {
  const result = validateOrders(values);

  if (result.invalidOrders.length > 0) {
    const messages = result.invalidOrders.flatMap((order) => order.errors);

    throw new ValidationError(messages.join("; "));
  }

  return result.validOrders;
}

export { validateOrdersOrThrow };

export { validateOrder, validateOrders };
