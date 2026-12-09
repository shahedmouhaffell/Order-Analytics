import { describe, test, expect } from "@jest/globals";
import { OrderReport } from "../src/classes/OrderReport.js";
import type { Order } from "../src/types/order.types.js";

describe("OrderReport", () => {
  test("should return shipment results even if one shipment fails", async () => {
    const orders = [
      {
        id: "ORD-1001",
        customer: { id: "C-1", name: "Ahmad" },
        status: "completed",
        createdAt: "2026-01-03T10:15:00Z",
        items: [{ sku: "KB-01", name: "Keyboard", price: 45, quantity: 2 }],
      },
      {
        id: "ORD-9999",
        customer: { id: "C-2", name: "Sara" },
        status: "completed",
        createdAt: "2026-01-04T08:30:00Z",
        items: [{ sku: "MS-01", name: "Mouse", price: 20, quantity: 1 }],
      },
    ] satisfies Order[];

    const report = new OrderReport(orders);

    const result = await report.getShipmentReport();

    expect(result).toHaveLength(2);

    expect(result[0]).toEqual({
      orderId: "ORD-1001",
      status: "delivered",
    });

    expect(result[1]).toEqual({
      orderId: "ORD-9999",
      errorType: "missing-shipment",
      error: "Shipment not found for order: ORD-9999",
    });
  });
});
