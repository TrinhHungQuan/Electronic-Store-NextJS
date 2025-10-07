import { Metadata } from "next";
import ProductForm from "../../_components/ProductForm";

const NewProductPage = () => {
  return <ProductForm title="Thêm sản phẩm mới" />;
};

export const metadata: Metadata = {
  title: "Thêm sản phẩm mới (Admin)",
  description: "Thêm sản phẩm mới (Admin)",
};

export default NewProductPage;
