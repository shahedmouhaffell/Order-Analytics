import { shipmentData } from "../data/shipments.js";
import { ShipmentNotFoundError } from "../errors/app.errors.js";

function getShipmentStatus(orderId: string): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const shipment = shipmentData.find((item) => item.orderId === orderId);

    setTimeout(() => {
      if (!shipment) {
        reject(new ShipmentNotFoundError(orderId));
        return;
      }

      resolve(shipment.status);
    }, shipment?.delayMs ?? 0);
  });
}

export { getShipmentStatus };
