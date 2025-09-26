import { prisma } from "@/prisma/client";
import { Box, Flex, Grid } from "@radix-ui/themes";
import { notFound } from "next/navigation";
import EditProductButton from "./EditProductButton";
import ProductDetails from "./ProductDetails";
import DeleteProductButton from "./DeleteProductButton";

interface Props {
  params: Promise<{ id: string }>;
}

const ProductAdminDetailPage = async ({ params }: Props) => {
  const { id } = await params;

  const product = await prisma.product.findUnique({
    where: { id: parseInt(id) },
  });

  if (!product) notFound();

  return (
    <Grid columns={{ initial: "1", md: "5" }} gap="5">
      <Box className="lg:col-span-4">
        <ProductDetails product={product} />
      </Box>
      <Box>
        <Flex direction="column" gap="4">
          <EditProductButton productId={product.id} />
          <DeleteProductButton productId={product.id} />
        </Flex>
      </Box>
    </Grid>
  );
};

export default ProductAdminDetailPage;
