import React from "react";
import RegisterForm from "./_components/RegisterForm";
import { Metadata } from "next";

const RegisterPage = () => {
  return <RegisterForm title="Đăng Ký" />;
};

export const metadata: Metadata = {
  title: "Đăng Ký",
  description: "Đăng Ký",
};

export default RegisterPage;
