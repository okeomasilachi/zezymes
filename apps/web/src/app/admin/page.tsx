import React from "react";
import { prisma } from "@zenith/database";
import { AdminDashboardClient } from "./admin-client";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [products, orders, inquiries, distributors, settings] = await Promise.all([
    prisma.product.findMany({
      include: { category: true, variants: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.order.findMany({
      include: { items: true, payments: true },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
    prisma.contactEnquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
    prisma.distributorApplication.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
    prisma.siteSetting.findMany(),
  ]);

  const totalSales = orders
    .filter((o) => o.paymentStatus === "PAID")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingOrdersCount = orders.filter((o) => o.status === "PENDING_PAYMENT" || o.status === "PROCESSING").length;
  const lowStockProducts = products.filter((p) => p.stockQuantity < 50);

  return (
    <div className="container mx-auto px-4 py-8">
      <AdminDashboardClient
        initialProducts={products}
        initialOrders={orders}
        initialInquiries={inquiries}
        initialDistributors={distributors}
        initialSettings={settings}
        stats={{
          totalSales,
          totalOrders: orders.length,
          pendingOrdersCount,
          totalProducts: products.length,
          lowStockCount: lowStockProducts.length,
        }}
      />
    </div>
  );
}
