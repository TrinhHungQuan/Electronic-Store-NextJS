"use client";

import {
  Button,
  Card,
  Flex,
  RadioGroup,
  Separator,
  Text,
  TextField,
} from "@radix-ui/themes";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import Image from "next/image";
import { FaImage } from "react-icons/fa";
import { useCart } from "../context/CartContext";

interface CartItem {
  id: number;
  quantity: number;
  product: {
    id: number;
    name: string;
    price: number;
    images?: { url: string }[];
  };
}

const CheckoutPageClient = () => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [address, setAddress] = useState("");
  const router = useRouter();
  const { refreshCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price);
  };

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get("/api/cart");
        setItems(Array.isArray(res.data) ? res.data : []);
      } catch (error) {
        console.error("Failed to load cart: " + error);
      }
    };
    fetchCart();
  }, []);

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const totalItems = Array.isArray(items)
    ? items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const handleCheckout = async () => {
    try {
      if (!fullname || !address || !phone || !paymentMethod) {
        toast.error("Vui lòng điền đầy đủ thông tin cần thiết.");
        return;
      }

      setLoading(true);
      await axios.post("/api/checkout", {
        fullname,
        address,
        phone,
        paymentMethod,
      });

      toast.success("Đặt hàng thành công!");
      refreshCart();
      router.push("/success");
    } catch (error) {
      console.error(error);
      toast.error("Thanh toán thất bại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Flex align="center" direction="column" gap="4" style={{ width: "100%" }}>
      <Flex gap="6" direction={{ initial: "column", md: "row" }}>
        {/* Left */}

        <Card style={{ width: "500px", padding: "15px" }}>
          <Flex direction="column" justify="between" gap="4" mb="4">
            <Text size="5" weight="bold" align="center">
              Thanh Toán Đơn Hàng
            </Text>
            <div>
              <Text size="3" weight="medium">
                Họ và Tên <span className="text-red-500">*</span>
              </Text>
              <TextField.Root
                placeholder="Nhập Họ và Tên"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                className="w-full mt-1"
                radius="medium"
              />
            </div>

            <div>
              <Text size="3" weight="medium">
                Địa Chỉ <span className="text-red-500">*</span>
              </Text>
              <TextField.Root
                placeholder="Nhập Địa Chỉ"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full mt-1"
                radius="medium"
              />
            </div>

            <div>
              <Text size="3" weight="medium">
                Số Điện Thoại <span className="text-red-500">*</span>
              </Text>
              <TextField.Root
                placeholder="Nhập Số Điện Thoại"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full mt-1"
                radius="medium"
              />
            </div>

            <div>
              <Text size="3" weight="medium">
                Phương Thức Thanh Toán
              </Text>
              <RadioGroup.Root
                value={paymentMethod}
                onValueChange={setPaymentMethod}
                className="flex gap-6 mt-2"
              >
                <RadioGroup.Item value="COD">
                  Thanh toán tiền mặt
                </RadioGroup.Item>
                <RadioGroup.Item value="Bank">Chuyển khoản</RadioGroup.Item>
              </RadioGroup.Root>
            </div>
          </Flex>

          <Flex direction="column" gap="2">
            <Button
              onClick={handleCheckout}
              disabled={loading}
              style={{
                backgroundColor: "black",
                color: "white",
                cursor: "pointer",
              }}
            >
              {loading ? "Đang Xử Lý" : "Đặt Hàng"}
            </Button>
            <Button
              onClick={() => router.push("/cart")}
              disabled={loading}
              style={{
                backgroundColor: "white",
                color: "black",
                boxShadow: "0 0px 3px rgba(0, 0, 0, 0.25)",
                cursor: "pointer",
              }}
            >
              Trở lại Giỏ Hàng
            </Button>
          </Flex>
        </Card>

        {/* Right */}
        <Card style={{ width: "500px", padding: "15px" }}>
          <Flex
            direction="column"
            justify="between"
            className="h-full min-h-[350px]"
          >
            <Text size="4" weight="bold" mb="2" align="center">
              Đơn Hàng
            </Text>

            <div className="flex-1">
              {items.length === 0 ? (
                <Text size="2" color="gray">
                  Giỏ hàng của bạn trống.
                </Text>
              ) : (
                <div className="space-y-3">
                  {items.map((item, index) => (
                    <div key={item.id}>
                      <Flex
                        key={item.id}
                        justify="between"
                        align="center"
                        className="pb-2"
                      >
                        <Flex align="center" gap="3">
                          {item.product.images &&
                          item.product.images.length > 0 ? (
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
                          <Flex direction="column">
                            <Text size="3" weight="medium">
                              {item.product.name}
                            </Text>
                            <Text size="1" weight="light" color="gray">
                              {formatPrice(item.product.price)}đ x{" "}
                              {item.quantity}
                            </Text>
                          </Flex>
                        </Flex>
                        <Text size="2">
                          {formatPrice(item.product.price * item.quantity)}đ
                        </Text>
                      </Flex>
                      {index !== items.length - 1 && (
                        <Separator my="2" size="4" />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Always stay at the bottom */}
            <Flex
              justify="between"
              className="pt-4 border-t mt-4 border-zinc-300"
            >
              <Text weight="bold" size="3">
                Tổng sản phẩm: {totalItems}
              </Text>
              <Text weight="bold" size="3">
                Tổng cộng: {formatPrice(total)}đ
              </Text>
            </Flex>
          </Flex>
        </Card>
      </Flex>
    </Flex>
  );
};

export default CheckoutPageClient;
