import LoginPage from "./LoginPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Đăng Nhập",
  description: "Đăng Nhập",
};

export default function Page() {
  return <LoginPage />;
}
