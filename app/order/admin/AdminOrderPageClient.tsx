"use client";

import OrderStatusBadge from "@/app/components/OrderStatusBadge";
import {
  Order,
  OrderItem,
  OrderStatus,
  Product,
  ProductImage,
} from "@prisma/client";
import { Card, Flex, Text } from "@radix-ui/themes";
import Image from "next/image";
import Link from "next/link";
import { FaImage } from "react-icons/fa";

export interface OrderWithRelations extends Order {
  user: {
    email: string | null;
  };
  orderItems: (OrderItem & {
    product: Product & {
      images: ProductImage[];
    };
  })[];
}

export interface OrderQuery {
  orderStatus: OrderStatus;
  pageSize: string;
  page: string;
}

interface Props {
  orders: OrderWithRelations[];
}

const AdminOrderPageClient = ({ orders }: Props) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price);
  };

  if (orders.length === 0) {
    return (
      <Flex direction="column">
        <Text
          className="text-center mt-4"
          size="2"
          color="gray"
          weight="medium"
        >
          Chưa có đơn hàng.
        </Text>
      </Flex>
    );
  }

  return (
    <Flex direction="column" gap="2">
      <div className="grid gap-4">
        {orders.map((order) => {
          const totalQuantity = order.orderItems.reduce(
            (sum, item) => sum + item.quantity,
            0
          );
          return (
            <Card key={order.id} className="p-4">
              <Link href={`/order/admin/${order.id}`} className="block">
                <Flex justify="between">
                  <Flex gap="1" direction="column">
                    <Text size="2" color="gray" weight="medium">
                      Đơn Hàng #{order.id}
                    </Text>
                    <Text size="2" color="gray" weight="medium">
                      Tên Khách Hàng: {order.fullname} ({order.user?.email})
                    </Text>
                  </Flex>

                  <Flex align="center" gap="2">
                    <Text size="1" color="gray">
                      Ngày đặt:{" "}
                      {new Date(order.createdAt).toLocaleDateString("vi-VN")}
                    </Text>
                    <OrderStatusBadge orderStatus={order.status} />
                  </Flex>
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

export default AdminOrderPageClient;
