import { Pencil2Icon } from "@radix-ui/react-icons";
import { Button } from "@radix-ui/themes";
import Link from "next/link";

const EditProductButton = ({ productId }: { productId: number }) => {
  return (
    <Button>
      <Pencil2Icon />
      <Link href={`/products/admin/${productId}/edit`}>Chỉnh Sửa Sản Phẩm</Link>
    </Button>
  );
};

export default EditProductButton;
