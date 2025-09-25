import { Box } from "@radix-ui/themes";
import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const LoadingNewProductPage = () => {
  return (
    <div className="flex items-center justify-center">
      <Box className="max-w-xl space-y-3 w-full">
        <Skeleton height={20} />
        <Skeleton height={20} />
        <Skeleton height={20} />
        <Skeleton height={20} />
        <Skeleton height={20} />
        <Skeleton height={20} />
        <Skeleton height={20} />
      </Box>
    </div>
  );
};

export default LoadingNewProductPage;
