import React from "react";
import { prisma } from "@zenith/database";
import { FALLBACK_PRODUCTS } from "@/lib/catalog-data";
import { AdminDashboardClient } from "./admin-client";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  let products: any[] = [];
  let orders: any[] = [];
  let inquiries: any[] = [];
  let distributors: any[] = [];
  let settings: any[] = [];

  try {
    const results = await Promise.all([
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

    products = results[0];
    orders = results[1];
    inquiries = results[2];
    distributors = results[3];
    settings = results[4];
  } catch {
    // Graceful fallback when running standalone without live database connection
    products = FALLBACK_PRODUCTS as any;
    orders = [
      {
        id: "ord-demo-1",
        orderNumber: "ZE-2024-8921",
        guestEmail: "distributor.north@gmail.com",
        customerName: "Alhaji Musa Garba",
        customerPhone: "+2348033492090",
        status: "PROCESSING",
        paymentStatus: "PAID",
        deliveryMethod: "STANDARD",
        totalAmount: 185000,
        createdAt: new Date().toISOString(),
        items: [
          { id: "item-1", productName: "Agric Zyme 3x Liquid Fertilizer", quantity: 10, unitPrice: 18500, totalPrice: 185000 },
        ],
      },
      {
        id: "ord-demo-2",
        orderNumber: "ZE-2024-4192",
        guestEmail: "farm.operations@zenith.ng",
        customerName: "Dr. Emmanuel Okon",
        customerPhone: "+2348021122334",
        status: "DELIVERED",
        paymentStatus: "PAID",
        deliveryMethod: "EXPRESS",
        totalAmount: 45000,
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        items: [
          { id: "item-2", productName: "Poultry Zyme Feed Supplement", quantity: 3, unitPrice: 15000, totalPrice: 45000 },
        ],
      },
    ];
    settings = [
      { id: "s1", key: "phone_primary", value: "+234 803 349 2090" },
      { id: "s2", key: "announcement_text", value: "Get Special Bulk & Seasonal Offers on Selected Bio-Enzymes" },
      { id: "s3", key: "office_address", value: "KM 37 Abuja–Keffi Expressway, Angwan Tofa, Karu, Nasarawa State, Nigeria" },
    ];
  }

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
