import { Metadata } from "next";
import OrderPageClient from "./OrderPageClient";

const OrderPage = async () => {
  return <OrderPageClient />;
};

export const metadata: Metadata = {
  title: "Đơn Hàng",
  description: "Đơn Hàng",
};

export default OrderPage;
