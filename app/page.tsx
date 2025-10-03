import { Flex } from "@radix-ui/themes";
import CategoriesMenu from "./CategoriesMenu";
import ProductsMenu from "./ProductsMenu";

export default async function Home() {
  return (
    <Flex direction="column" gap="5">
      <CategoriesMenu />
      <ProductsMenu />
    </Flex>
  );
}
