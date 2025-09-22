"use client";

import { Container, Flex, Text } from "@radix-ui/themes";

const Footer = () => {
  return (
    <footer className="border-t border-zinc-400 mt-10 px-5 py-4">
      <Container>
        <Flex
          justify="between"
          align="center"
          className="text-sm text-zinc-600 flex-col"
        >
          <Text>&copy; {new Date().getFullYear()} Điện Máy Hùng Quân.</Text>
          <Text>Địa chỉ: Hoà Mỹ - Xuân Cảnh - Đắk Lắk</Text>
          <Text>Số điện thoại: 0398619151 - 0707446029</Text>
          <Text>Email: trinhhungquan12345@gmail.com</Text>
        </Flex>
      </Container>
    </footer>
  );
};

export default Footer;
