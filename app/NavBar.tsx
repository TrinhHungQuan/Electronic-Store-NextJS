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

const NavBar = () => {
  const router = useRouter();
  const [search, setSearch] = useState("");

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
              placeholder="Tìm kiếm sản phẩm"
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
          </Flex>
          <Flex gap="5" className="items-center">
            <AuthStatus />
            <FaShoppingCart
              className="w-6 h-6 cursor-pointer"
              onClick={() => {
                router.push("");
              }}
            />
          </Flex>
        </Flex>
      </Container>
    </nav>
  );
};

const AuthStatus = memo(() => {
  const { status, data: session } = useSession();
  const [open, setOpen] = useState(false);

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
          <DropdownMenu.Item
            className="cursor-pointer"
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
              <Button variant="soft" color="gray">
                Huỷ
              </Button>
            </AlertDialog.Cancel>
            <AlertDialog.Action>
              <Button
                color="red"
                onClick={() => signOut({ callbackUrl: "/api/auth/signin" })}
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
