import { describe, test, expect } from "@jest/globals";
import {
  calculateOrderTotal,
  calculateRevenue,
  calculateCustomerSpending,
} from "../src/analytics/order.analytics.js";
import type { Order } from "../src/types/order.types.js";

const orders = [
  {
    id: "ORD-1001",
    customer: { id: "C-1", name: "Ahmad" },
    status: "completed",
    createdAt: "2026-01-03T10:15:00Z",
    items: [
      { sku: "KB-01", name: "Keyboard", price: 45, quantity: 2 },
      { sku: "MS-01", name: "Mouse", price: 20, quantity: 1 },
    ],
  },
  {
    id: "ORD-1003",
    customer: { id: "C-1", name: "Ahmad" },
    status: "completed",
    createdAt: "2026-01-05T14:10:00Z",
    items: [{ sku: "HD-01", name: "USB Hub", price: 35, quantity: 2 }],
  },
  {
    id: "ORD-1005",
    customer: { id: "C-2", name: "Sara" },
    status: "completed",
    createdAt: "2026-01-07T09:00:00Z",
    items: [
      { sku: "MS-01", name: "Mouse", price: 20, quantity: 3 },
      { sku: "HD-01", name: "USB Hub", price: 35, quantity: 1 },
    ],
  },
  {
    id: "ORD-1002",
    customer: { id: "C-2", name: "Sara" },
    status: "pending",
    createdAt: "2026-01-04T08:30:00Z",
    items: [{ sku: "MN-01", name: "Monitor", price: 180, quantity: 1 }],
  },
] satisfies Order[];

describe("Order Analytics", () => {
  test("should calculate the total value of an order", () => {
    const total = calculateOrderTotal(orders[0]!);

    expect(total).toBe(110);
  });

  test("should calculate revenue from completed orders only", () => {
    const revenue = calculateRevenue(orders);

    expect(revenue).toBe(275);
  });

  test("should group customer spending correctly", () => {
    const spending = calculateCustomerSpending(orders);

    expect(spending).toEqual({
      "C-1": {
        customerName: "Ahmad",
        total: 180,
      },
      "C-2": {
        customerName: "Sara",
        total: 95,
      },
    });
  });

  test("should return zero revenue when orders array is empty", () => {
    const revenue = calculateRevenue([]);

    expect(revenue).toBe(0);
  });
});
