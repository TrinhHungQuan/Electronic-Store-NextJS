"use client";

import React from "react";
import { Button, Card, Flex, Text } from "@radix-ui/themes";
import { OrderWithRelations } from "../AdminOrderPageClient";
import { FaImage } from "react-icons/fa";
import Image from "next/image";
import OrderStatusesSelect from "./OrderStatusesSelect";
import { OrderStatus } from "@prisma/client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface Props {
  order: OrderWithRelations;
}

const orderStatuses: Record<OrderStatus, { label: string }> = {
  PENDING: { label: "Đang xử lý" },
  PAID: { label: "Đã thanh toán" },
  SHIPPED: { label: "Đã vận chuyển" },
  DELIVERED: { label: "Đã giao" },
  CANCELLED: { label: "Đã huỷ" },
};

const AdminOrderDetail = ({ order }: Props) => {
  const router = useRouter();
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price);
  };

  const totalQuantity = order.orderItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const handleChange = async (newStatus: OrderStatus) => {
    try {
      await axios.patch(`/api/order/${order.id}`, { status: newStatus });
      router.refresh();
      const label = orderStatuses[newStatus]?.label ?? newStatus;
      toast.success(`Trạng thái đơn hàng đã được cập nhật thành "${label}".`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Flex direction="column" gap="3">
        <Text weight="medium" size="4">
          Đơn Hàng #{order.id}
        </Text>
        <Card>
          <Flex justify="between">
            {/* Left */}
            <Flex direction="column" gap="2">
              <Text size="1" color="gray">
                Ngày đặt:{" "}
                {new Date(order.createdAt).toLocaleDateString("vi-VN")}
              </Text>
              <Flex gap="2" align="center">
                <Text weight="medium" size="2">
                  Tên khách hàng:
                </Text>
                <Flex gap="1" align="baseline">
                  <Text>{order.fullname}</Text>
                  <Text size="2" color="gray">
                    ({order.user?.email})
                  </Text>
                </Flex>
              </Flex>

              <Flex gap="2" align="center">
                <Text weight="medium" size="2">
                  Địa chỉ giao hàng:
                </Text>
                <Text>{order.address}</Text>
              </Flex>

              <Flex gap="2" align="center">
                <Text weight="medium" size="2">
                  Số điện thoại:
                </Text>
                <Text>{order.phone}</Text>
              </Flex>

              <Flex gap="2" align="center">
                <Text weight="medium" size="2">
                  Phương thức thanh toán:
                </Text>
                <Text>{order.paymentMethod}</Text>
              </Flex>
            </Flex>

            {/* Right */}
            <Flex align="start">
              <Flex align="center" gap="2">
                <Text size="2" color="gray">
                  Trạng thái đơn hàng:
                </Text>
                <OrderStatusesSelect
                  orderStatus={order.status}
                  onChange={handleChange}
                  paymentMethod={order.paymentMethod ?? undefined}
                />
              </Flex>
            </Flex>
          </Flex>
        </Card>
        <Card>
          <Flex direction="column" gap="4">
            <Text weight="medium" size="3">
              Sản phẩm của đơn hàng
            </Text>
            <Flex gap="4" wrap="wrap" className="mt-2" direction="column">
              {order.orderItems.map((item) => (
                <Flex key={item.id} align="center" gap="4">
                  {item.product.images && item.product.images.length > 0 ? (
                    <Image
                      src={item.product.images[0].url}
                      alt={item.product.name}
                      width={90}
                      height={90}
                      className="object-contain"
                    />
                  ) : (
                    <FaImage className="w-20 h-10" />
                  )}
                  <Flex direction="column" className="flex-1" gap="1">
                    <Flex justify="between" align="center">
                      <Text size="4">{item.product.name}</Text>
                      <Text color="gray" size="3">
                        x{item.quantity}
                      </Text>
                    </Flex>
                    <Flex>
                      <Text color="gray" size="2">
                        {formatPrice(item.price)}đ
                      </Text>
                    </Flex>
                  </Flex>
                </Flex>
              ))}
            </Flex>
            <Flex justify="end" align="center">
              <Text size="3" weight="medium">
                Tổng số tiền ({totalQuantity} sản phẩm):{" "}
                {formatPrice(order.total)}đ
              </Text>
            </Flex>
          </Flex>
        </Card>
      </Flex>
    </>
  );
};

export default AdminOrderDetail;
