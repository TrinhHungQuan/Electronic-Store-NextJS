import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  type Role = "USER" | "ADMIN";

  interface Session {
    user: {
      id: string;
      role: Role;
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role: Role;
  }
}

declare module "next-auth/jwt" {
  type Role = "USER" | "ADMIN";

  interface JWT {
    id: string;
    role: Role;
  }
}
