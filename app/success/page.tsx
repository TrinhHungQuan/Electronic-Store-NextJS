import { Metadata } from "next";
import FadeInWhenVisible from "../components/FadeInWhenVisible";
import CheckoutSuccess from "./CheckoutSuccess";

const SuccessPage = () => {
  return (
    <FadeInWhenVisible>
      <CheckoutSuccess />
    </FadeInWhenVisible>
  );
};

export const metadata: Metadata = {
  title: "Đặt Hàng Thành Công",
  description: "Đặt Hàng Thành Công",
};

export default SuccessPage;
