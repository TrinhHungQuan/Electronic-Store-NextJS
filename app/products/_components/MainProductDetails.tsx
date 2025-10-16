"use client";

import { useCart } from "@/app/context/CartContext";
import { Product, ProductImage } from "@prisma/client";
import { Button, Card, Flex, Grid, Text } from "@radix-ui/themes";
import axios from "axios";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaImage,
  FaCaretRight,
} from "react-icons/fa";
import { toast } from "sonner";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("vi-VN").format(price);
};

type ProductWithImages = Product & { images: ProductImage[] };

interface Props {
  product: ProductWithImages;
  category: string;
  brand: string;
  // categoryHref: string;
  // brandHref: string;
}

const MainProductDetails = ({ product, category, brand }: Props) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const images = product.images || [];
  const [fade, setFade] = useState(false);
  const { data: session, status } = useSession();
  const router = useRouter();
  const { refreshCart } = useCart();

  const handleChangeImage = (newIndex: number) => {
    setFade(true);
    setTimeout(() => {
      setSelectedIndex(newIndex);
      setFade(false);
    }, 250);
  };

  const handlePrev = () => {
    handleChangeImage(
      selectedIndex === 0 ? images.length - 1 : selectedIndex - 1
    );
  };

  const handleNext = () => {
    handleChangeImage(
      selectedIndex === images.length - 1 ? 0 : selectedIndex + 1
    );
  };

  const onStock = product.stock === 0;

  // Add To Cart Button
  const handleAddToCart = async () => {
    if (status === "unauthenticated") {
      router.push("/api/auth/signin");
      return;
    }
    try {
      await axios.post("/api/cart", { productId: product.id, quantity: 1 });
      refreshCart();
      toast.success("🎉 Đã thêm sản phẩm vào giỏ hàng!");
    } catch (error) {
      toast.error("❌ Thêm sản phẩm thất bại. Vui lòng thử lại!");
    }
  };

  // Buy Now Button
  const handleBuyNow = async () => {
    if (status === "unauthenticated") {
      router.push("/api/auth/signin");
      return;
    }
    try {
      await axios.post("/api/cart", { productId: product.id, quantity: 1 });
      refreshCart();
      router.push("/cart");
      toast.success("🎉 Đã thêm sản phẩm vào giỏ hàng!");
    } catch (error) {
      toast.error("❌ Thêm sản phẩm thất bại. Vui lòng thử lại!");
    }
  };

  return (
    <>
      <Flex align="center" gap="2" mb="4">
        <Link
          href={`/products/${product.category.toLocaleLowerCase()}`}
          className="text-zinc-400 text-sm"
        >
          {category}
        </Link>
        <FaCaretRight className="inline w-2 items-center text-zinc-400" />
        <Link
          href={`/products/${product.brand.toLocaleLowerCase()}`}
          className="text-zinc-400 text-sm"
        >
          {brand}
        </Link>
        <FaCaretRight className="inline w-2 items-center text-zinc-400" />
        <Text className="text-sm text-zinc-600">{product.name}</Text>
      </Flex>

      <Grid
        columns={{ initial: "1", md: "3" }}
        gap="5"
        className="w-full grid-cols-1 md:grid-cols-2"
        style={{ gridTemplateColumns: "2fr 1fr", alignItems: "start" }}
      >
        {/* Left Column */}
        <Flex direction="column" gap="4" className="w-full">
          <Card className="w-full">
            <Flex gap="4" className="flex-col">
              <div className="relative flex items-center justify-center h-80 bg-white rounded-md mb-5 overflow-hidden">
                {images.length > 0 ? (
                  <>
                    <div
                      className={`relative w-full h-full flex items-center justify-center transition-opacity duration-500 ${
                        fade ? "opacity-0" : "opacity-100"
                      }`}
                    >
                      <Image
                        src={images[selectedIndex].url}
                        alt={product.name}
                        fill
                        className="object-contain rounded-md"
                      />
                    </div>

                    <button
                      onClick={handlePrev}
                      className="absolute left-3 bg-gray-800/40 hover:bg-gray-800/60 text-white p-2 rounded-full"
                    >
                      <FaChevronLeft size={20} />
                    </button>
                    <button
                      onClick={handleNext}
                      className="absolute right-3 bg-gray-800/40 hover:bg-gray-800/60 text-white p-2 rounded-full"
                    >
                      <FaChevronRight size={20} />
                    </button>
                  </>
                ) : (
                  <FaImage className="w-10 h-10 mb-5" />
                )}
              </div>

              <div className="flex flex-row items-center justify-center gap-2 overflow-x-auto mt-3 scrollbar-hide">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleChangeImage(idx)}
                    className={`border rounded-md overflow-hidden flex items-center justify-center bg-white w-20 h-20 transition-all duration-300 ${
                      selectedIndex === idx
                        ? "border-blue-500"
                        : "border-gray-300"
                    }`}
                  >
                    <div className="relative w-full h-full">
                      <Image
                        src={img.url}
                        alt={`Thumbnail ${idx + 1}`}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </Flex>
          </Card>
          <Card className="w-full">
            <Flex direction="column" gap="4">
              <Text size="5" className="font-medium">
                Thông tin sản phẩm
              </Text>
              <Text size="3">{product.description}</Text>
            </Flex>
          </Card>
        </Flex>

        {/* Right Column */}
        <Flex className="w-full">
          <Card className="w-full">
            <Flex direction="column" gap="3">
              <Text size="4" className="font-bold">
                {product.name}
              </Text>
              {product.stock > 0 ? (
                <Flex gap="1" align="center">
                  <Text size="1" className="font-medium text-green-500">
                    Còn hàng
                  </Text>
                  <Text size="1" className="font-medium">
                    (Kho: {product.stock})
                  </Text>
                </Flex>
              ) : (
                <Text size="1" className="font-medium text-red-500">
                  Hết Hàng
                </Text>
              )}
              <Flex gap="2" align="center">
                <Text className="font-medium text-sm md:text-[16px]">
                  Giá bán:
                </Text>
                <Text className="text-red-500 font-bold text-sm md:text-xl">
                  {formatPrice(product.price)} đ
                </Text>
              </Flex>
              <Button
                style={{ height: "45px", cursor: "pointer" }}
                color="amber"
                disabled={onStock}
                onClick={handleAddToCart}
              >
                Thêm Vào Giỏ Hàng
              </Button>
              <Button
                style={{ height: "45px", cursor: "pointer" }}
                color="blue"
                disabled={onStock}
                onClick={handleBuyNow}
              >
                Mua Ngay
              </Button>
            </Flex>
          </Card>
        </Flex>
      </Grid>
    </>
  );
};

export default MainProductDetails;
