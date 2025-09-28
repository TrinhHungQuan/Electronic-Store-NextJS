"use client";

import {
  Avatar,
  Box,
  Button,
  Container,
  DropdownMenu,
  Flex,
  Text,
  TextField,
} from "@radix-ui/themes";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { MagnifyingGlassIcon } from "@radix-ui/react-icons";
import { FaShoppingCart } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

const NavBar = () => {
  const router = useRouter();
  const { status, data: session } = useSession();
  return (
    <nav className="border-b border-zinc-400 mb-5 px-5 py-3">
      <Container>
        <Flex justify="between" className="items-center" gap="3">
          <Flex className="items-center gap-10">
            <Link href="/">
              <Image src="/Logo.png" alt="HQ Logo" height={45} width={45} />
            </Link>
            <TextField.Root placeholder="Tìm kiếm" className="w-80">
              <TextField.Slot>
                <MagnifyingGlassIcon />
              </TextField.Slot>
            </TextField.Root>
          </Flex>
          <Flex gap="5" className="items-center">
            {status === "authenticated" && (
              <DropdownMenu.Root>
                <DropdownMenu.Trigger>
                  <Avatar
                    src={session.user!.image!}
                    fallback="?"
                    size={"2"}
                    className="cursor-pointer"
                    referrerPolicy="no-referrer"
                  />
                </DropdownMenu.Trigger>
                <DropdownMenu.Content>
                  <DropdownMenu.Label>
                    <Text size="2">{session.user!.email}</Text>
                  </DropdownMenu.Label>
                  <DropdownMenu.Item>
                    <Link href="/api/auth/signout">Đăng Xuất</Link>
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Root>
              // <Button className="cursor-pointer">
              //   <Link href="/api/auth/signout">Đăng Xuất</Link>
              // </Button>
            )}
            {status === "unauthenticated" && (
              <Button className="cursor-pointer">
                <Link href="/api/auth/signin">Đăng Nhập</Link>
              </Button>
            )}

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

export default NavBar;
