"use client";

import {
  AlertDialog,
  Avatar,
  Box,
  Button,
  Container,
  DropdownMenu,
  Flex,
  Spinner,
  Text,
  TextField,
} from "@radix-ui/themes";
import Image from "next/image";
import Link from "next/link";
import React, { memo, useState } from "react";
import { MagnifyingGlassIcon } from "@radix-ui/react-icons";
import { FaShoppingCart } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Brand, Category } from "@prisma/client";
import { IoMenu } from "react-icons/io5";
import { useCart } from "./context/CartContext";

const categories: Record<Category, { label: string }> = {
  REFRIGERATOR: { label: "Tủ lạnh" },
  AIR_CONDITIONER: { label: "Máy lạnh" },
  TV: { label: "TV" },
  WASHING_MACHINE: { label: "Máy giặt" },
  ELECTRONIC: { label: "Đồ điện tử" },
  RICE_COOKER: { label: "Nồi cơm điện" },
  GAS_STOVE: { label: "Bếp ga" },
  BIKE: { label: "Xe đạp" },
  ELECTRIC_BIKE: { label: "Xe đạp điện" },
  WATER_FILTER: { label: "Máy lọc nước" },
  FAN: { label: "Máy quạt" },
  OTHER: { label: "Khác" },
};

const brands: Record<Brand, { label: string }> = {
  AQUA: { label: "Aqua" },
  SAMSUNG: { label: "Samsung" },
  LG: { label: "LG" },
  TOSHIBA: { label: "Toshiba" },
  PANASONIC: { label: "Panasonic" },
  SUNHOUSE: { label: "Sunhouse" },
  SONY: { label: "Sony" },
  TCL: { label: "TCL" },
  SANAKY: { label: "Sanaky" },
  DRACA: { label: "Draca" },
  SENKO: { label: "Senko" },
  HITACHI: { label: "Hitachi" },
  OTHER_BRAND: { label: "Khác" },
};

const NavBar = () => {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const { cartCount } = useCart();
  const { status, data: session } = useSession();

  const handleSearch = (e?: React.KeyboardEvent<HTMLInputElement>) => {
    if (e && e.key !== "Enter") return;
    if (!search.trim()) return;
    router.push(`/products/search?query=${encodeURIComponent(search.trim())}`);
  };

  return (
    <nav className="border-b border-zinc-400 mb-5 px-5 py-3">
      <Container>
        <Flex justify="between" className="items-center" gap="3">
          <Flex className="items-center gap-5">
            <Link href="/">
              <Image src="/Logo.png" alt="HQ Logo" height={45} width={200} />
            </Link>
            <TextField.Root
              placeholder="Tìm kiếm"
              className="w-80"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearch}
            >
              <TextField.Slot>
                <MagnifyingGlassIcon
                  className="cursor-pointer"
                  onClick={() => handleSearch()}
                />
              </TextField.Slot>
            </TextField.Root>

            {/* Dropdown for Categories & Brands */}
            <DropdownMenu.Root>
              <DropdownMenu.Trigger>
                <Button
                  variant="soft"
                  style={{ cursor: "pointer" }}
                  color="gray"
                >
                  <IoMenu className="inline h-4 w-4" />
                  Danh Mục / Thương Hiệu
                </Button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content>
                {/* Categories */}
                <DropdownMenu.Sub>
                  <DropdownMenu.SubTrigger>Danh Mục</DropdownMenu.SubTrigger>
                  <DropdownMenu.SubContent>
                    {Object.entries(categories).map(([key, value]) => (
                      <DropdownMenu.Item
                        key={key}
                        onClick={() =>
                          router.push(`/products/${key.toLowerCase()}`)
                        }
                        style={{ cursor: "pointer" }}
                      >
                        {value.label}
                      </DropdownMenu.Item>
                    ))}
                  </DropdownMenu.SubContent>
                </DropdownMenu.Sub>

                {/* Brands */}
                <DropdownMenu.Sub>
                  <DropdownMenu.SubTrigger>Thương Hiệu</DropdownMenu.SubTrigger>
                  <DropdownMenu.SubContent>
                    {Object.entries(brands).map(([key, value]) => (
                      <DropdownMenu.Item
                        key={key}
                        onClick={() =>
                          router.push(`/products/${key.toLowerCase()}`)
                        }
                        style={{ cursor: "pointer" }}
                      >
                        {value.label}
                      </DropdownMenu.Item>
                    ))}
                  </DropdownMenu.SubContent>
                </DropdownMenu.Sub>
              </DropdownMenu.Content>
            </DropdownMenu.Root>
          </Flex>

          <Flex gap="5" className="items-center">
            <AuthStatus />
            {(session?.user?.role === "USER" ||
              status === "unauthenticated") && (
              <div
                className="relative cursor-pointer"
                onClick={() => router.push("/cart")}
              >
                <FaShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute top-3 -right-2 bg-gray-300 text-black rounded-full text-xs font-medium w-4 h-4 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
            )}
          </Flex>
        </Flex>
      </Container>
    </nav>
  );
};

const AuthStatus = memo(() => {
  const { status, data: session } = useSession();
  const [open, setOpen] = useState(false);
  const router = useRouter();

  if (status === "loading") return <Skeleton width="3rem" />;
  if (status === "unauthenticated")
    return (
      <Button className="cursor-pointer">
        <Link href="/api/auth/signin">Đăng Nhập</Link>
      </Button>
    );
  return (
    <>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          <button className="cursor-pointer rounded-full border-none bg-transparent">
            <Avatar
              src={session?.user?.image ?? undefined}
              fallback={session?.user?.name?.[0] ?? "?"}
              size={"2"}
              className="cursor-pointer"
              referrerPolicy="no-referrer"
            />
          </button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Label>
            <Text size="2">
              {session?.user?.email} ({session?.user?.name})
            </Text>
          </DropdownMenu.Label>
          {session?.user?.role === "ADMIN" ? (
            <>
              <DropdownMenu.Item
                style={{ cursor: "pointer" }}
                onClick={() => router.push("/dashboard/admin")}
              >
                Tổng Quan Doanh Số (Dashboard)
              </DropdownMenu.Item>
              <DropdownMenu.Item
                style={{ cursor: "pointer" }}
                onClick={() => router.push("/products/admin/list")}
              >
                Quản Lý Sản Phẩm
              </DropdownMenu.Item>
              <DropdownMenu.Item
                style={{ cursor: "pointer" }}
                onClick={() => router.push("/order/admin")}
              >
                Quản Lý Đơn Hàng
              </DropdownMenu.Item>
            </>
          ) : (
            <>
              <DropdownMenu.Item
                style={{ cursor: "pointer" }}
                onClick={() => router.push("/order")}
              >
                Đơn Hàng Của Tôi
              </DropdownMenu.Item>
            </>
          )}
          <DropdownMenu.Item
            style={{ cursor: "pointer" }}
            onClick={() => setOpen(true)}
          >
            Đăng Xuất
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <AlertDialog.Root open={open} onOpenChange={setOpen}>
        <AlertDialog.Content>
          <AlertDialog.Title>Xác nhận đăng xuất</AlertDialog.Title>
          <AlertDialog.Description>
            Bạn có chắc chắn muốn đăng xuất khỏi hệ thống?
          </AlertDialog.Description>
          <Flex mt="4" gap="3" justify="end">
            <AlertDialog.Cancel>
              <Button variant="soft" color="gray" style={{ cursor: "pointer" }}>
                Huỷ
              </Button>
            </AlertDialog.Cancel>
            <AlertDialog.Action>
              <Button
                color="red"
                onClick={() => signOut({ callbackUrl: "/api/auth/signin" })}
                style={{ cursor: "pointer" }}
              >
                Đăng Xuất
              </Button>
            </AlertDialog.Action>
          </Flex>
        </AlertDialog.Content>
      </AlertDialog.Root>
    </>
  );
});

export default NavBar;
