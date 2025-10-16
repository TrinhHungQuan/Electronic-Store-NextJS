import { prisma } from "@/prisma/client";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Group by date for total sales and total quantity
    const ordersByDate = await prisma.order.groupBy({
      by: ["createdAt"],
      _sum: { total: true },
      _count: { id: true },
    });

    const quantityByDate = await prisma.orderItem.groupBy({
      by: ["orderId"],
      _sum: { quantity: true },
    });

    const brandSales = await prisma.orderItem.groupBy({
      by: ["productId"],
      _sum: { price: true, quantity: true },
    });

    const products = await prisma.product.findMany({
      select: { id: true, brand: true },
    });

    const brandTotals: Record<string, number> = {};

    for (const item of brandSales) {
      const product = products.find((p) => p.id === item.productId);
      if (product) {
        brandTotals[product.brand] =
          (brandTotals[product.brand] || 0) + (item._sum.price || 0);
      }
    }

    const dailySales = await prisma.order.findMany({
      select: {
        createdAt: true,
        total: true,
        orderItems: {
          select: { quantity: true },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    const dailyMap: Record<
      string,
      { totalSales: number; totalQuantity: number }
    > = {};

    for (const order of dailySales) {
      const date = order.createdAt.toISOString().split("T")[0];
      const totalQty = order.orderItems.reduce((acc, i) => acc + i.quantity, 0);

      if (!dailyMap[date]) {
        dailyMap[date] = { totalSales: 0, totalQuantity: 0 };
      }

      dailyMap[date].totalSales += order.total;
      dailyMap[date].totalQuantity += totalQty;
    }

    const dailyData = Object.entries(dailyMap).map(
      ([date, { totalSales, totalQuantity }]) => ({
        date,
        totalSales,
        totalQuantity,
      })
    );

    const brandData = Object.entries(brandTotals).map(([brand, value]) => ({
      name: brand,
      value,
    }));

    return NextResponse.json({
      salesByDate: dailyData,
      salesByBrand: brandData,
    });
  } catch (error) {
    console.error("Dashboard data error:", error);
    return NextResponse.json(
      { error: "Failed to load dashboard data" },
      { status: 500 }
    );
  }
}
