"use client";

import { Button, Container, Flex, TextField } from "@radix-ui/themes";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { MagnifyingGlassIcon } from "@radix-ui/react-icons";
import { FaShoppingCart } from "react-icons/fa";
import { useRouter } from "next/navigation";

const NavBar = () => {
  const router = useRouter();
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
            <Button
              className="cursor-pointer"
              onClick={() => {
                router.push("");
              }}
            >
              Đăng Nhập
            </Button>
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
