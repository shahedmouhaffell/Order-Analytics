import { describe, test, expect } from "@jest/globals";
import { getShipmentStatus } from "../src/services/shipment.service.js";

describe("getShipmentStatus", () => {
  test("should return shipment status when shipment exists", async () => {
    const status = await getShipmentStatus("ORD-1001");

    expect(status).toBe("delivered");
  });
  
  test("should throw an error when shipment does not exist", async () => {
  await expect(
    getShipmentStatus("ORD-9999"),
  ).rejects.toThrow(
    "Shipment not found for order: ORD-9999",
  );
});
});
