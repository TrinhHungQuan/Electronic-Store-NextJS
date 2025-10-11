import { Metadata } from "next";
import CartPageClient from "./CartPageClient";

export const metadata: Metadata = {
  title: "Giỏ Hàng",
  description: "Giỏ Hàng",
};

const CartPage = () => {
  return <CartPageClient />;
};

export default CartPage;
