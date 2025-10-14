import { prisma } from "@/prisma/client";
import { Card, Flex, Separator, Table, Text } from "@radix-ui/themes";
import { getServerSession } from "next-auth";
import React from "react";
import authOptions from "../auth/AuthOptions";
import Link from "next/link";
import OrderStatusBadge from "../components/OrderStatusBadge";
import Image from "next/image";
import { FaImage } from "react-icons/fa";

const OrderPageClient = async () => {
  const session = await getServerSession(authOptions);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price);
  };

  const email = session?.user?.email ?? undefined;

  const user = await prisma.user.findUnique({
    where: { email },
    include: {
      order: {
        include: {
          orderItems: {
            include: {
              product: {
                include: { images: true },
              },
            },
          },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  const orders = user?.order || [];

  if (orders.length === 0) {
    return (
      <Flex direction="column">
        <Text size="5" weight="bold">
          Đơn Đã Mua
        </Text>
        <Text className="text-center mt-4">Bạn chưa có đơn hàng nào</Text>
      </Flex>
    );
  }

  return (
    <Flex direction="column" gap="2">
      <Text size="5" weight="bold">
        Đơn Đã Mua
      </Text>
      <div className="grid gap-4">
        {orders.map((order) => {
          const totalQuantity = order.orderItems.reduce(
            (sum, item) => sum + item.quantity,
            0
          );
          return (
            <Card key={order.id} className="p-4">
              <Link href={`/order/${order.id}`} className="block">
                <Flex justify="between">
                  <Text size="1" color="gray">
                    Ngày đặt:{" "}
                    {new Date(order.createdAt).toLocaleDateString("vi-VN")}
                  </Text>
                  <OrderStatusBadge orderStatus={order.status} />
                </Flex>

                <Flex gap="4" wrap="wrap" className="mt-2" direction="column">
                  {order.orderItems.map((item) => (
                    <Flex key={item.id} align="center" gap="4">
                      {item.product.images && item.product.images.length > 0 ? (
                        <Image
                          src={item.product.images[0].url}
                          alt={item.product.name}
                          width={60}
                          height={60}
                          className="object-contain"
                        />
                      ) : (
                        <FaImage className="w-20 h-10" />
                      )}
                      <Flex direction="column" className="flex-1" gap="1">
                        <Flex justify="between" align="center">
                          <Text>{item.product.name}</Text>
                          <Text color="gray" size="1">
                            x{item.quantity}
                          </Text>
                        </Flex>
                        <Flex>
                          <Text color="gray" size="1">
                            {formatPrice(item.price)}đ
                          </Text>
                        </Flex>
                      </Flex>
                    </Flex>
                  ))}
                </Flex>
                <Flex justify="end" gap="2" align="center">
                  <Text weight="medium" size="2">
                    Tổng số tiền ({totalQuantity} sản phẩm):
                  </Text>
                  <Text weight="bold" size="3">
                    {" "}
                    {formatPrice(order.total)}đ
                  </Text>
                </Flex>
              </Link>
            </Card>
          );
        })}
      </div>
    </Flex>
  );
};

export default OrderPageClient;
