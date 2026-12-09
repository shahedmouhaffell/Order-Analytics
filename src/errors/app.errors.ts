class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

class ShipmentNotFoundError extends Error {
  constructor(orderId: string) {
    super(`Shipment not found for order: ${orderId}`);
    this.name = "ShipmentNotFoundError";
  }
}

class UnexpectedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UnexpectedError";
  }
}

export { ValidationError, ShipmentNotFoundError, UnexpectedError };
