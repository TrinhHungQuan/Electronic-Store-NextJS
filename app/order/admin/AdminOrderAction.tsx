import ProductBrandFilter from "@/app/products/admin/list/ProductBrandFilter";
import ProductCategoryFilter from "@/app/products/admin/list/ProductCategoryFilter";
import { Flex, Button, Text } from "@radix-ui/themes";
import React from "react";
import OrderStatusFilter from "./OrderStatusFilter";

const AdminOrderAction = () => {
  return (
    <Flex justify="between">
      <Text size="5" weight="bold">
        Quản Lý Đơn Hàng
      </Text>
      <Flex gap="4">
        <Flex align="center" gap="1">
          <Text size="1" className="font-medium">
            Trạng thái đơn hàng:
          </Text>
          <OrderStatusFilter />
        </Flex>

        {/* <Flex align="center" gap="1">
          <Text size="1" className="font-medium">
            Nhãn hiệu:
          </Text>
          <ProductBrandFilter />
        </Flex> */}
      </Flex>
    </Flex>
  );
};

export default AdminOrderAction;
