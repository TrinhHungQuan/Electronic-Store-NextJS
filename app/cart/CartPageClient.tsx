"use client";

import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import axios from "axios";
import {
  Button,
  Callout,
  Card,
  Flex,
  Separator,
  Spinner,
  Text,
} from "@radix-ui/themes";
import Image from "next/image";
import { FaImage } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Link from "../components/Link";
import { useRouter } from "next/navigation";
import FadeInWhenVisible from "../components/FadeInWhenVisible";

const CartPageClient = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { refreshCart } = useCart();
  const router = useRouter();

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get("/api/cart");
        setItems(Array.isArray(res.data) ? res.data : []);
      } catch (error) {
        console.error("Failed to fetch cart: " + error);
        setError("Không thể tải giỏ hàng. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };
    fetchCart();
  }, []);

  const handleQuantityChange = async (
    productId: number,
    newQuantity: number
  ) => {
    const product = items.find((item) => item.productId === productId)?.product;

    if (!product) return;

    if (newQuantity < 1) return;

    if (newQuantity > product.stock) {
      setError(`Số lượng tối đa cho ${product.name} là ${product.stock}.`);
    }

    try {
      await axios.put("/api/cart/update", { productId, quantity: newQuantity });

      setItems((prev) =>
        prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: newQuantity }
            : item
        )
      );

      refreshCart();
      setError(null);
    } catch (error) {
      console.error("Failed to update quantity:", error);
      setError("Cập nhật số lượng thất bại.");
    }
  };

  const handleRemove = async (productId: number) => {
    try {
      await axios.delete("/api/cart/remove", { data: { productId } });
      setItems((prev) => prev.filter((item) => item.productId !== productId));
      refreshCart();
    } catch (error) {
      console.error("Failed to remove item: ", error);
      setError("Xoá sản phẩm thất bại.");
    }
  };

  const total = Array.isArray(items)
    ? items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    : 0;

  const totalItems = Array.isArray(items)
    ? items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  if (loading)
    return (
      <Flex justify="center" align="center" className="h-[60vh]">
        <Spinner size="3" />
      </Flex>
    );

  if (!items.length)
    return (
      <FadeInWhenVisible>
        <Card className="rounded-xl">
          <Flex justify="center" align="center" direction="column" gap="4">
            <Text align="center" size="4" weight="medium">
              Giỏ Hàng Trống
            </Text>
            <Link href="/">Tiếp tục mua sắm</Link>
          </Flex>
        </Card>
      </FadeInWhenVisible>
    );

  return (
    <FadeInWhenVisible>
      <Card className="rounded-xl">
        <Flex direction="column" gap="4" p="3">
          <Text size="5" weight="bold" align="center">
            Giỏ hàng của bạn
          </Text>

          {error && (
            <Callout.Root color="red" className="mb-4">
              <Callout.Text>{error}</Callout.Text>
            </Callout.Root>
          )}

          {items.map((item, index) => (
            <div key={item.id}>
              <Flex justify="between" align="center" className="py-3" gap="3">
                <Flex align="center" gap="5">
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
                  <Flex direction="column">
                    <Text size="3" className="font-bold">
                      {item.product.name}
                    </Text>
                    <Text size="2" className="font-medium">
                      {item.product.price.toLocaleString()}đ
                    </Text>
                  </Flex>
                </Flex>

                <Flex align="center" gap="2">
                  <Button
                    variant="soft"
                    color="gray"
                    onClick={() =>
                      handleQuantityChange(item.productId, item.quantity - 1)
                    }
                    style={{ cursor: "pointer" }}
                  >
                    -
                  </Button>

                  <Flex
                    align="center"
                    justify="center"
                    style={{ width: "20px" }}
                  >
                    <Text size="2" align="center" weight="medium">
                      {item.quantity}
                    </Text>
                  </Flex>

                  <Button
                    variant="soft"
                    color="gray"
                    onClick={() =>
                      handleQuantityChange(item.productId, item.quantity + 1)
                    }
                    disabled={item.quantity >= item.product.stock}
                    style={{ cursor: "pointer" }}
                  >
                    +
                  </Button>

                  <MdDelete
                    onClick={() => handleRemove(item.productId)}
                    color="red"
                    size="20"
                    className="cursor-pointer"
                  />
                </Flex>
              </Flex>
              {index !== items.length - 1 && <Separator my="2" size="4" />}
            </div>
          ))}
          <Flex justify="between" className="pt-4">
            <Text size="3" weight="bold">
              Tổng sản phẩm: {totalItems.toLocaleString()}
            </Text>
            <Text size="3" weight="bold">
              Tổng cộng: {total.toLocaleString()}đ
            </Text>
          </Flex>

          <Flex direction="column" justify="between" gap="3">
            <Button
              style={{
                backgroundColor: "black",
                color: "white",
                cursor: "pointer",
              }}
              onClick={() => router.push("/checkout")}
            >
              Thanh Toán
            </Button>
            <Button
              style={{
                backgroundColor: "white",
                color: "black",
                boxShadow: "0 0px 3px rgba(0, 0, 0, 0.25)",
                cursor: "pointer",
              }}
              onClick={() => router.push("/")}
            >
              Trở Về Trang Chủ
            </Button>
          </Flex>
        </Flex>
      </Card>
    </FadeInWhenVisible>
  );
};

export default CartPageClient;
