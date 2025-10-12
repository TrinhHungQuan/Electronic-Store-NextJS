"use client";

import { Button, Card, Flex, Text } from "@radix-ui/themes";
import { useRouter } from "next/navigation";
import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const CheckoutSuccess = () => {
  const router = useRouter();
  return (
    <Card>
      <Flex direction="column" align="center" gap="6">
        <Flex align="center" gap="4">
          <FaCheckCircle size="40" color="green" />
          <Text size="4" color="grass" weight="medium">
            Đơn Hàng Đã Được Đặt Thành Công!
          </Text>
        </Flex>
        <Text size="3">Cảm ơn quý khách đã tin tưởng và ủng hộ.</Text>
        <Flex align="center" gap="3">
          <Button
            onClick={() => router.push("/")}
            style={{
              backgroundColor: "white",
              color: "black",
              boxShadow: "0 0px 3px rgba(0, 0, 0, 0.25)",
              cursor: "pointer",
            }}
          >
            Quay Về Trang Chủ
          </Button>
          <Button
            onClick={() => router.push("/orders")}
            style={{
              backgroundColor: "black",
              color: "white",
              cursor: "pointer",
            }}
          >
            Xem Tất Cả Đơn Hàng
          </Button>
        </Flex>
      </Flex>
    </Card>
  );
};

export default CheckoutSuccess;
