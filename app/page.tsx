import { Flex } from "@radix-ui/themes";
import CategoriesMenu from "./CategoriesMenu";
import ProductsMenu from "./ProductsMenu";
import { prisma } from "@/prisma/client";
import FadeInWhenVisible from "./components/FadeInWhenVisible";
import { Metadata } from "next";

export default async function Home() {
  const refrigeratorProducts = await prisma.product.findMany({
    where: {
      category: "REFRIGERATOR",
    },
    include: { images: true },
    take: 4,
  });

  const airConditionerProducts = await prisma.product.findMany({
    where: {
      category: "AIR_CONDITIONER",
    },
    include: { images: true },
    take: 4,
  });

  const tvProducts = await prisma.product.findMany({
    where: {
      category: "TV",
    },
    include: { images: true },
    take: 4,
  });

  const washingMachineProducts = await prisma.product.findMany({
    where: {
      category: "WASHING_MACHINE",
    },
    include: { images: true },
    take: 4,
  });

  const electricBikeProducts = await prisma.product.findMany({
    where: {
      category: "ELECTRIC_BIKE",
    },
    include: { images: true },
    take: 4,
  });

  return (
    <Flex direction="column" gap="6">
      <FadeInWhenVisible>
        <CategoriesMenu />
      </FadeInWhenVisible>

      <FadeInWhenVisible>
        <ProductsMenu
          title="Tủ Lạnh"
          href="/products/refrigerator"
          category="refrigerator"
          products={refrigeratorProducts}
        />
      </FadeInWhenVisible>

      <FadeInWhenVisible>
        <ProductsMenu
          title="Máy Lạnh"
          href="/products/air_conditioner"
          category="air_conditioner"
          products={airConditionerProducts}
        />
      </FadeInWhenVisible>

      <FadeInWhenVisible>
        <ProductsMenu
          title="TV"
          href="/products/tv"
          category="tv"
          products={tvProducts}
        />
      </FadeInWhenVisible>

      <FadeInWhenVisible>
        <ProductsMenu
          title="Máy Giặt"
          href="/products/washing_machine"
          category="washing_machine"
          products={washingMachineProducts}
        />
      </FadeInWhenVisible>

      <FadeInWhenVisible>
        <ProductsMenu
          title="Xe Đạp Điện"
          href="/products/electric_bike"
          category="electric_bike"
          products={electricBikeProducts}
        />
      </FadeInWhenVisible>
    </Flex>
  );
}

export const metadata: Metadata = {
  title: "Điện máy Hùng Quân",
  description: "Điện máy Hùng Quân",
};
