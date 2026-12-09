import { ordersData } from "./data/orders.js";
import { validateOrders } from "./validators/order.validator.js";
import { OrderReport } from "./classes/OrderReport.js";
import { ValidationError, UnexpectedError } from "./errors/app.errors.js";

// Main function: controls the execution of the application.
async function main() {
  try {
    // 1. VALIDATION
    // Validate external orders data before using it.
    // Separate valid orders from invalid orders.
    const { validOrders, invalidOrders } = validateOrders(ordersData);

    console.log("\n========== VALIDATION SUMMARY ==========");

    // Display the number of valid and invalid orders.
    console.log("Valid Orders:", validOrders.length);
    console.log("Invalid Orders:", invalidOrders.length);

    // Display validation errors for each invalid order.
    invalidOrders.forEach((order, index) => {
      console.log(`Invalid Order ${index + 1}:`, order.errors);
    });

    // 2. CREATE REPORT
    // Create an OrderReport instance using only valid orders.
    const report = new OrderReport(validOrders);

    // 3. REVENUE SUMMARY
    // Calculate revenue from completed orders only.
    console.log("\n========== REVENUE SUMMARY ==========");

    console.log("Total Revenue:", report.getTotalRevenue());

    // 4. CUSTOMER SPENDING
    // Calculate and display total spending for all customers.
    console.log("\n========== CUSTOMER SPENDING ==========");

    const customerSpending = report.getAllCustomerSpending();
    const highestCustomer = report.getHighestSpendingCustomer();

    if (highestCustomer) {
      console.log("Highest Spending Customer:", highestCustomer.customerName);
      console.log("Total Spending:", highestCustomer.total);
    }

    Object.entries(customerSpending).forEach(([customerId, customer]) => {
      console.log(
        `${customer.customerName} (${customerId}): ${customer.total}`,
      );
    });

    // 5. SHIPMENT REPORT
    // Fetch shipment statuses for completed orders.
    // Promise.allSettled allows the report to continue if one lookup fails.
    console.log("\n========== SHIPMENT REPORT ==========");

    const shipmentReport = await report.getShipmentReport();

    shipmentReport.forEach((shipment) => {
      if ("status" in shipment) {
        console.log(`${shipment.orderId}: ${shipment.status}`);
      } else {
        console.log(
          `${shipment.orderId}: ${shipment.errorType} - ${shipment.error}`,
        );
      }
    });
    // 5. PRODUCT SUMMARY
    // Display the product with the highest sold quantity.
    console.log("\n========== PRODUCT SUMMARY ==========");

    const bestProduct = report.getBestSellingProduct();

    if (bestProduct) {
      console.log("Best Selling Product:", bestProduct.name);
      console.log("SKU:", bestProduct.sku);
      console.log("Quantity Sold:", bestProduct.quantity);
    } else {
      console.log("No product sales available.");
    }
  } catch (error: unknown) {
    // 6. ERROR HANDLING

    // Handle invalid input, such as data that is not an array.
    if (error instanceof ValidationError) {
      console.error("\nInvalid Input:", error.message);

      // Handle unexpected application failures.
    } else if (error instanceof UnexpectedError) {
      console.error("\nUnexpected Failure:", error.message);

      // Catch any other error that was not expected.
    } else {
      console.error("\nUnexpected Failure:", error);
    }
  }
}

// Start the application.
main();
