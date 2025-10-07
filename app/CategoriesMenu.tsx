import { Box, Card, Flex, Grid, Text } from "@radix-ui/themes";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const categories: { label: string; image: string; link: string }[] = [
  { label: "Tủ lạnh", image: "/Tu_Lanh.jpg", link: "/products/refrigerator" },
  {
    label: "Máy lạnh",
    image: "/May_Lanh.jpg",
    link: "/products/air_conditioner",
  },
  { label: "TV", image: "/TV.jpg", link: "/products/tv" },
  {
    label: "Máy giặt",
    image: "/May_Giat.jpg",
    link: "/products/washing_machine",
  },
  {
    label: "Đồ điện tử",
    image: "/Do_Dien_Tu.jpg",
    link: "/products/electronic",
  },
  {
    label: "Nồi cơm điện",
    image: "/Noi_Com_Dien.jpg",
    link: "/products/rice_cooker",
  },
  { label: "Bếp ga", image: "/Bep_Ga.jpg", link: "/products/gas_stove" },
  { label: "Xe đạp", image: "/Xe_Dap.jpg", link: "/products/bike" },
  {
    label: "Xe đạp điện",
    image: "/Xe_Dap_Dien.jpg",
    link: "/products/electric_bike",
  },
  {
    label: "Máy lọc nước",
    image: "/May_Loc_Nuoc.jpg",
    link: "/products/water_filter",
  },
  {
    label: "Máy quạt",
    image: "/May_Quat.jpg",
    link: "/products/fan",
  },
  { label: "Khác", image: "/Other.jpg", link: "/products/other" },
];

const CategoriesMenu = () => {
  return (
    <>
      <Card className="p-4 rounded-xl">
        <Grid columns="6" gap="3" width="auto">
          {categories.map((category) => (
            <Card
              asChild
              key={category.label}
              className="cursor-pointer flex items-center justify-center p-4 w-40 h-40 transition hover:shadow-lg"
            >
              <Link
                href={category.link}
                className="w-full h-full flex items-center justify-center"
              >
                <Flex
                  direction="column"
                  align="center"
                  justify="center"
                  className="gap-2 h-full"
                >
                  <Box className="flex-1 flex items-center justify-center">
                    <Image
                      src={category.image}
                      alt={category.label}
                      width={60}
                      height={60}
                      className="object-contain"
                    />
                  </Box>

                  <Text size="2" className="text-center">
                    {category.label}
                  </Text>
                </Flex>
              </Link>
            </Card>
          ))}
        </Grid>
      </Card>
    </>
  );
};

export default CategoriesMenu;
