import { prisma } from "@/prisma/client";
import { Box, Flex, Grid } from "@radix-ui/themes";
import { notFound } from "next/navigation";
import EditProductButton from "./EditProductButton";
import ProductDetails from "./ProductDetails";
import DeleteProductButton from "./DeleteProductButton";
import { getServerSession } from "next-auth";
import authOptions from "@/app/auth/AuthOptions";

interface Props {
  params: Promise<{ id: string }>;
}

const ProductAdminDetailPage = async ({ params }: Props) => {
  const session = await getServerSession(authOptions);
  const { id } = await params;

  const product = await prisma.product.findUnique({
    where: { id: parseInt(id) },
    include: { images: true },
  });

  if (!product) notFound();

  return (
    <Grid columns={{ initial: "1", md: "5" }} gap="5">
      <Box className="lg:col-span-4">
        <ProductDetails product={product} />
      </Box>
      {session && (
        <Box>
          <Flex direction="column" gap="4">
            <EditProductButton productId={product.id} />
            <DeleteProductButton productId={product.id} />
          </Flex>
        </Box>
      )}
    </Grid>
  );
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id: parseInt(id) },
  });

  return {
    title: product?.name + " (Admin)",
    desciption: "Details of issue " + product?.name + " (Admin)",
  };
}

export default ProductAdminDetailPage;
