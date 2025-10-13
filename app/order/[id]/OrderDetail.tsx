"use client";

import { Order, OrderItem, Product, ProductImage } from "@prisma/client";
import { AlertDialog, Button, Card, Flex, Text } from "@radix-ui/themes";
import Image from "next/image";
import { useState } from "react";
import { FaImage } from "react-icons/fa";

export interface OrderWithRelations extends Order {
  orderItems: (OrderItem & {
    product: Product & {
      images: ProductImage[];
    };
  })[];
}

interface Props {
  order: OrderWithRelations;
}

const OrderDetail = ({ order }: Props) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price);
  };

  const isDisable =
    order.status === "SHIPPED" ||
    order.status === "CANCELLED" ||
    order.status === "DELIVERED" ||
    order.status === "PAID";

  const [open, setOpen] = useState(false);

  return (
    <>
      <Card>
        <Flex direction="column" gap="4">
          <Flex align="center" justify="between">
            <Text weight="medium" size="4">
              Đơn Hàng #{order.id}
            </Text>
            <Text size="1" color="gray">
              Ngày đặt: {new Date(order.createdAt).toLocaleDateString("vi-VN")}
            </Text>
          </Flex>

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
          <Flex justify="between" align="center">
            <Text size="3" weight="medium">
              Tổng số tiền: {formatPrice(order.total)}đ
            </Text>
            <Button
              onClick={() => setOpen(true)}
              color="gray"
              disabled={isDisable}
              style={{ cursor: "pointer" }}
            >
              Huỷ Đơn Hàng
            </Button>
          </Flex>
        </Flex>
      </Card>
      <AlertDialog.Root open={open} onOpenChange={setOpen}>
        <AlertDialog.Content>
          <AlertDialog.Title>
            Xác nhận huỷ đơn hàng #{order.id}
          </AlertDialog.Title>
          <AlertDialog.Description>
            Bạn có chắc chắn muốn huỷ đơn hàng này không?
          </AlertDialog.Description>
          <Flex mt="4" gap="3" justify="end">
            <AlertDialog.Cancel>
              <Button variant="soft" color="gray" style={{ cursor: "pointer" }}>
                Quay Lại
              </Button>
            </AlertDialog.Cancel>
            <AlertDialog.Action>
              <Button
                color="red"
                onClick={() => {}}
                style={{ cursor: "pointer" }}
              >
                Huỷ Đơn Hàng
              </Button>
            </AlertDialog.Action>
          </Flex>
        </AlertDialog.Content>
      </AlertDialog.Root>
    </>
  );
};

export default OrderDetail;
