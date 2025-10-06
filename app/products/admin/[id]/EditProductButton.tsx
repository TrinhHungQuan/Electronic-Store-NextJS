import { Pencil2Icon } from "@radix-ui/react-icons";
import { Button } from "@radix-ui/themes";
import Link from "next/link";

const EditProductButton = ({ productId }: { productId: number }) => {
  return (
    <Button radius="medium" style={{ cursor: "pointer" }}>
      <Pencil2Icon />
      <Link href={`/products/admin/edit/${productId}`}>Cập Nhật Sản Phẩm</Link>
    </Button>
  );
};

export default EditProductButton;
