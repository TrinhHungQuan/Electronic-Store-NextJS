export { default } from "next-auth/middleware";

export const config = {
  matcher: [
    "/products/admin/new",
    "/products/admin/edit/:id+",
    "/products/admin/list",
  ],
};
