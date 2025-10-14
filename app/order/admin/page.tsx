import { getServerSession } from "next-auth";
import React from "react";
import AdminOrderPageClient from "./AdminOrderPageClient";

const AdminOrderPage = () => {
  return <AdminOrderPageClient />;
};

export default AdminOrderPage;
