import React from "react";
import DashboardComponents from "./DashboardComponents";
import { Metadata } from "next";

const AdminDashboardPage = () => {
  return <DashboardComponents />;
};

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Dashboard",
};

export default AdminDashboardPage;
