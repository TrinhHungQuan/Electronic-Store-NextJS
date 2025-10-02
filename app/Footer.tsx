"use client";

import { Container, Flex, Text } from "@radix-ui/themes";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { FaFacebook } from "react-icons/fa";
import Image from "next/image";

const Footer = () => {
  const { status, data: session } = useSession();
  return (
    <footer className="border-t border-zinc-400 mt-10 px-5 py-4">
      <Container>
        <Flex mb="3" gap="3">
          <Link
            href="https://www.facebook.com/profile.php?id=61554868656720"
            target="_blank"
            className="flex items-center gap-2 text-blue-600"
          >
            <FaFacebook className="text-xl" />
          </Link>
          <Link
            href="https://zalo.me/0398619151"
            target="_blank"
            className="flex items-center gap-2"
          >
            <Image src="/Logo_Zalo.png" alt="Zalo" width={20} height={20} />
          </Link>
        </Flex>

        <Flex
          gap="4"
          className="flex-col md:flex-row text-zinc-600 text-sm"
          justify="between"
        >
          <div className="flex flex-col gap-3">
            <Text className="text-lg font-bold">GIỚI THIỆU</Text>
            <div className="flex flex-col gap-2">
              <Text>&copy; {new Date().getFullYear()} Điện Máy Hùng Quân.</Text>
              <Text>Địa chỉ: Hoà Mỹ - Xuân Cảnh - Đắk Lắk</Text>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Text className="text-lg font-bold">TÀI KHOẢN</Text>
            <div className="flex flex-col gap-2">
              {status === "authenticated" ? (
                <>
                  <Text>Đăng nhập</Text>
                  <Text>Đăng xuất</Text>
                </>
              ) : (
                <>
                  <Link href="/api/auth/signin">Đăng nhập</Link>
                  <Link href="/register">Đăng ký</Link>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Text className="text-lg font-bold ">LIÊN HỆ</Text>
            <div className="flex flex-col gap-2">
              <Text>Số điện thoại: 0398619151 - 0707446029</Text>
              <Text>Email: trinhhungquan12345@gmail.com</Text>
            </div>
          </div>
        </Flex>
      </Container>
    </footer>
  );
};

export default Footer;
