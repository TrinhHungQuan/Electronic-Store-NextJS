"use client";

import { AlertDialog, Button, Flex } from "@radix-ui/themes";
import React from "react";

const DeleteProductButton = ({ productId }: { productId: number }) => {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger>
        <Button color="red">Xoá Sản Phẩm</Button>
      </AlertDialog.Trigger>
      <AlertDialog.Content>
        <AlertDialog.Title>Xác Nhận Xoá Sản Phẩm</AlertDialog.Title>
        <AlertDialog.Description>
          Bạn có chắc muốn xoá sản phẩm này không?
        </AlertDialog.Description>
        <Flex mt="4" gap="3">
          <AlertDialog.Cancel>
            <Button variant="soft" color="gray">
              Huỷ
            </Button>
          </AlertDialog.Cancel>
          <AlertDialog.Action>
            <Button color="red">Xoá Sản Phẩm</Button>
          </AlertDialog.Action>
        </Flex>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
};

export default DeleteProductButton;
