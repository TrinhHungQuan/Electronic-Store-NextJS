import React from "react";
import CheckoutPageClient from "./CheckoutPageClient";
import FadeInWhenVisible from "../components/FadeInWhenVisible";

const CheckoutPage = () => {
  return (
    <FadeInWhenVisible>
      <CheckoutPageClient />
    </FadeInWhenVisible>
  );
};

export default CheckoutPage;
