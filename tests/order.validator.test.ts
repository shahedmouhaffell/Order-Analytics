import { describe, test, expect } from "@jest/globals";
import { validateOrders } from "../src/validators/order.validator.js";
import { ValidationError } from "../src/errors/app.errors.js";

describe("validateOrders", () => {
  test("should throw ValidationError when input is not an array", () => {
    expect(() => validateOrders("invalid data")).toThrow(ValidationError);
  });

  test("should return invalid orders without stopping validation", () => {
    const result = validateOrders([
      {
        id: "ORD-1",
        customer: { id: "C-1", name: "Ahmad" },
        status: "completed",
        createdAt: "invalid-date",
        items: [],
      },
    ]);

    expect(result.validOrders).toHaveLength(0);
    expect(result.invalidOrders).toHaveLength(1);
  });
});
