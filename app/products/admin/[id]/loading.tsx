import ProductCategoryBadge from "@/app/components/ProductCategoryBadge";
import { Card, Heading, Flex, Text, Box } from "@radix-ui/themes";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const LoadingProductDetailPage = () => {
  return (
    <Box className="max-w-xl">
      <Card>
        <Skeleton width="10rem" />
        <Skeleton />
        <Skeleton width="5rem" />
        <Flex className="my-2 gap-1 items-center">
          <Skeleton width="4rem" />
          <Skeleton width="8rem" />
        </Flex>
        <Flex className="mb-2 gap-1 items-center">
          <Skeleton width="4rem" />
          <Skeleton width="8rem" />
        </Flex>
        <Skeleton count={3} />
      </Card>
    </Box>
  );
};

export default LoadingProductDetailPage;
