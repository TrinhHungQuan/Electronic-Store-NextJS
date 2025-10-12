import React from "react";
import CheckoutPageClient from "./CheckoutPageClient";
import FadeInWhenVisible from "../components/FadeInWhenVisible";
import { Metadata } from "next";

const CheckoutPage = () => {
  return (
    <FadeInWhenVisible>
      <CheckoutPageClient />
    </FadeInWhenVisible>
  );
};

export const metadata: Metadata = {
  title: "Thanh Toán",
  description: "Thanh Toán",
};

export default CheckoutPage;
