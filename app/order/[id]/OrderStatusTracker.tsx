import { OrderStatus } from "@prisma/client";
import { Flex, Separator, Text } from "@radix-ui/themes";
import React from "react";
import { BsCashCoin } from "react-icons/bs";
import { GoPackage } from "react-icons/go";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";
import { TbTruckDelivery } from "react-icons/tb";
import { MdCancel } from "react-icons/md";

interface Props {
  status: OrderStatus;
  paymentMethod?: string | null;
}

const OrderStatusTracker = ({ status, paymentMethod }: Props) => {
  return (
    <>
      {/* Order Status */}
      {status === "PENDING" && (
        <Flex gap="5" align="center" justify="center" mb="5">
          <Flex direction="column" gap="1" align="center">
            <GoPackage size="30" color="green" />
            <Text size="2" weight="medium" color="green">
              Đang Xử Lý
            </Text>
          </Flex>

          <Separator my="2" size="3" />

          {paymentMethod === "Bank" && (
            <>
              <Flex direction="column" align="center" gap="1">
                <BsCashCoin size="30" />
                <Text size="2" weight="medium">
                  Đã Thanh Toán
                </Text>
              </Flex>
              <Separator my="2" size="3" />
            </>
          )}

          <Flex direction="column" gap="1" align="center">
            <TbTruckDelivery size="30" />
            <Text size="2" weight="medium">
              Đã vận chuyển
            </Text>
          </Flex>

          <Separator my="2" size="3" />

          <Flex direction="column" gap="1" align="center">
            <IoIosCheckmarkCircleOutline size="30" />
            <Text size="2" weight="medium">
              Đã giao
            </Text>
          </Flex>
        </Flex>
      )}

      {status === "PAID" && (
        <Flex gap="5" align="center" justify="center" mb="5">
          <Flex direction="column" gap="1" align="center">
            <GoPackage size="30" color="green" />
            <Text size="2" weight="medium" color="green">
              Đang Xử Lý
            </Text>
          </Flex>

          <Separator my="2" size="3" color="green" />

          {paymentMethod === "Bank" && (
            <>
              <Flex direction="column" align="center" gap="1">
                <BsCashCoin size="30" color="green" />
                <Text size="2" weight="medium" color="green">
                  Đã Thanh Toán
                </Text>
              </Flex>
              <Separator my="2" size="3" />
            </>
          )}

          <Flex direction="column" gap="1" align="center">
            <TbTruckDelivery size="30" />
            <Text size="2" weight="medium">
              Đã vận chuyển
            </Text>
          </Flex>

          <Separator my="2" size="3" />

          <Flex direction="column" gap="1" align="center">
            <IoIosCheckmarkCircleOutline size="30" />
            <Text size="2" weight="medium">
              Đã giao
            </Text>
          </Flex>
        </Flex>
      )}

      {status === "SHIPPED" && (
        <Flex gap="5" align="center" justify="center" mb="5">
          <Flex direction="column" gap="1" align="center">
            <GoPackage size="30" color="green" />
            <Text size="2" weight="medium" color="green">
              Đang Xử Lý
            </Text>
          </Flex>

          <Separator my="2" size="3" color="green" />

          {paymentMethod === "Bank" && (
            <>
              <Flex direction="column" align="center" gap="1">
                <BsCashCoin size="30" color="green" />
                <Text size="2" weight="medium" color="green">
                  Đã Thanh Toán
                </Text>
                <Separator my="2" size="3" color="green" />
              </Flex>
            </>
          )}

          <Flex direction="column" gap="1" align="center">
            <TbTruckDelivery size="30" color="green" />
            <Text size="2" weight="medium" color="green">
              Đã vận chuyển
            </Text>
          </Flex>

          <Separator my="2" size="3" />

          <Flex direction="column" gap="1" align="center">
            <IoIosCheckmarkCircleOutline size="30" />
            <Text size="2" weight="medium">
              Đã giao
            </Text>
          </Flex>
        </Flex>
      )}

      {status === "DELIVERED" && (
        <Flex gap="5" align="center" justify="center" mb="5">
          <Flex direction="column" gap="1" align="center">
            <GoPackage size="30" color="green" />
            <Text size="2" weight="medium" color="green">
              Đang Xử Lý
            </Text>
          </Flex>

          <Separator my="2" size="3" color="green" />

          {paymentMethod === "Bank" && (
            <>
              <Flex direction="column" align="center" gap="1">
                <BsCashCoin size="30" color="green" />
                <Text size="2" weight="medium" color="green">
                  Đã Thanh Toán
                </Text>
              </Flex>
              <Separator my="2" size="3" color="green" />
            </>
          )}

          <Flex direction="column" gap="1" align="center">
            <TbTruckDelivery size="30" color="green" />
            <Text size="2" weight="medium" color="green">
              Đã vận chuyển
            </Text>
          </Flex>

          <Separator my="2" size="3" color="green" />

          <Flex direction="column" gap="1" align="center">
            <IoIosCheckmarkCircleOutline size="30" color="green" />
            <Text size="2" weight="medium" color="green">
              Đã giao
            </Text>
          </Flex>
        </Flex>
      )}

      {status === "CANCELLED" && (
        <Flex gap="5" align="center" justify="center" mb="5">
          <Flex direction="column" gap="1" align="center">
            <GoPackage size="30" />
            <Text size="2" weight="medium">
              Đang Xử Lý
            </Text>
          </Flex>

          <Separator my="2" size="3" />

          {paymentMethod === "Bank" && (
            <>
              <Flex direction="column" align="center" gap="1">
                <BsCashCoin size="30" />
                <Text size="2" weight="medium">
                  Đã Thanh Toán
                </Text>
              </Flex>
              <Separator my="2" size="3" />
            </>
          )}

          <Flex direction="column" gap="1" align="center">
            <TbTruckDelivery size="30" />
            <Text size="2" weight="medium">
              Đã vận chuyển
            </Text>
          </Flex>

          <Separator my="2" size="3" />

          <Flex direction="column" gap="1" align="center">
            <IoIosCheckmarkCircleOutline size="30" />
            <Text size="2" weight="medium">
              Đã giao
            </Text>
          </Flex>

          <Separator my="2" size="3" />

          <Flex direction="column" gap="1" align="center">
            <MdCancel size="30" color="red" />
            <Text size="2" weight="medium" color="red">
              Đã huỷ
            </Text>
          </Flex>
        </Flex>
      )}
    </>
  );
};

export default OrderStatusTracker;
