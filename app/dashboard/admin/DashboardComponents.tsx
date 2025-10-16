"use client";

import { Card, Flex, Text } from "@radix-ui/themes";
import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

interface SalesByDate {
  date: string;
  totalSales: number;
  totalQuantity: number;
}

interface SalesByBrand {
  name: string;
  value: number;
}

const DashboardComponents = () => {
  const [salesByDate, setSalesByDate] = useState<SalesByDate[]>([]);
  const [salesByBrand, setSalesByBrand] = useState<SalesByBrand[]>([]);

  const totalSales = salesByDate.reduce(
    (sum, item) => sum + item.totalSales,
    0
  );

  const totalQuantity = salesByDate.reduce(
    (sum, item) => sum + item.totalQuantity,
    0
  );

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(price);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/dashboard");
        setSalesByDate(res.data.salesByDate ?? []);
        setSalesByBrand(res.data.salesByBrand ?? []);
      } catch (error) {
        console.error("Error loading dashboard data: ", error);
      }
    };
    fetchData();
  }, []);

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#9C27B0",
    "#E91E63",
  ];

  return (
    <Flex direction="column" gap="2">
      <Text size="5" weight="bold">
        Tổng Quan
      </Text>
      <Card>
        <Flex direction="column" gap="1">
          <Flex gap="1" align="baseline">
            <Text size="2" weight="medium">
              Tổng doanh số:
            </Text>
            <Text size="3" weight="bold" color="red">
              {formatPrice(totalSales)}
            </Text>
          </Flex>

          <Flex gap="1" align="baseline">
            <Text size="2" weight="medium">
              Tổng sản phẩm bán ra:
            </Text>
            <Text size="3" weight="bold" color="red">
              {totalQuantity}
            </Text>
          </Flex>
        </Flex>
      </Card>
      <Flex gap="2" justify="between" wrap="wrap">
        {/* Total Sales Line Chart */}
        <Card className="p-4 rounded-xl w-full md:w-[49%]">
          <Flex direction="column" gap="2">
            <Text size="3" weight="bold">
              Tổng doanh số theo ngày
            </Text>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesByDate}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis
                  tickFormatter={(value) => formatPrice(value)}
                  tick={{ fontSize: 9 }}
                />
                <Tooltip
                  formatter={(value) => formatPrice(Number(value))}
                  labelFormatter={(label) => `Ngày: ${label}`}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="totalSales"
                  stroke="#8884d8"
                  activeDot={{ r: 8 }}
                  name="Tổng doanh số (đồng)"
                />
              </LineChart>
            </ResponsiveContainer>
          </Flex>
        </Card>

        {/* Total Quantity Bar Chart */}
        <Card className="p-4 rounded-xl w-full md:w-[49%]">
          <Flex direction="column" gap="2">
            <Text size="3" weight="bold">
              Tổng số sản phẩm bán ra theo ngày
            </Text>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesByDate}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="totalQuantity"
                  fill="#82ca9d"
                  name="Tổng số sản phẩm"
                />
              </BarChart>
            </ResponsiveContainer>
          </Flex>
        </Card>
      </Flex>

      {/* Sales by Brand Pie Chart */}
      <Card className="p-4 rounded-xl">
        <Flex direction="column" gap="2">
          <Text size="3" weight="bold">
            Doanh số theo thương hiệu
          </Text>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={salesByBrand as any}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                label={(entry: any) =>
                  `${entry.name} (${formatPrice(entry.value)})`
                }
              >
                {salesByBrand.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => formatPrice(Number(value))}
                labelFormatter={(label) => `Thương hiệu: ${label}`}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Flex>
      </Card>
    </Flex>
  );
};

export default DashboardComponents;
