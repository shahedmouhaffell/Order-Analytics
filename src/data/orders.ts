export const ordersData: unknown = [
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
    id: "ORD-1002",
    customer: { id: "C-2", name: "Sara" },
    status: "pending",
    createdAt: "2026-01-04T08:30:00Z",
    items: [{ sku: "MN-01", name: "Monitor", price: 180, quantity: 1 }],
  },
  {
    id: "ORD-1003",
    customer: { id: "C-1", name: "Ahmad" },
    status: "completed",
    createdAt: "2026-01-05T14:10:00Z",
    items: [{ sku: "HD-01", name: "USB Hub", price: 35, quantity: 2 }],
  },
  {
    id: "ORD-1004",
    customer: { id: "C-3", name: "Omar" },
    status: "cancelled",
    createdAt: "2026-01-05T16:45:00Z",
    items: [
      { sku: "KB-01", name: "Keyboard", price: 45, quantity: 1 },
      { sku: "MN-01", name: "Monitor", price: 180, quantity: 1 },
    ],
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
    id: "ORD-1006",
    customer: { id: "C-4", name: "Lina" },
    status: "completed",
    createdAt: "2026-01-08T11:20:00Z",
    items: [{ sku: "MN-01", name: "Monitor", price: 180, quantity: 2 }],
  },
  {
    id: "ORD-1007",
    customer: { id: "C-3", name: "Omar" },
    status: "pending",
    createdAt: "2026-01-09T12:00:00Z",
    items: [
      { sku: "KB-01", name: "Keyboard", price: 45, quantity: 1 },
      { sku: "MS-01", name: "Mouse", price: 20, quantity: 2 },
    ],
  },
  {
    id: "ORD-1008",
    customer: { id: "C-5", name: "Nour" },
    status: "completed",
    createdAt: "invalid-date",
    items: [{ sku: "KB-01", name: "Keyboard", price: 45, quantity: 0 }],
  },
];
