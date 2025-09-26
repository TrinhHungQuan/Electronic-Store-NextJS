import { prisma } from "@/prisma/client";
import { Box, Grid } from "@radix-ui/themes";
import { notFound } from "next/navigation";
import EditProductButton from "./EditProductButton";
import ProductDetails from "./ProductDetails";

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
    <Grid columns={{ initial: "1", md: "2" }} gap="5">
      <Box className="max-w-xl">
        <ProductDetails product={product} />
      </Box>
      <Box>
        <EditProductButton productId={product.id} />
      </Box>
    </Grid>
  );
};

export default ProductAdminDetailPage;
