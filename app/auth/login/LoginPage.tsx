"use client";

import { Button, Callout, Flex, Text, TextField } from "@radix-ui/themes";
import { getProviders, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { FaGoogle } from "react-icons/fa";
import Link from "@/app/components/Link";
import { Metadata } from "next";

const LoginPage = () => {
  const [providers, setProviders] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const res = await getProviders();
      setProviders(res);
      setLoading(false);
    })();
  }, []);

  const handleCredentialsLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (result?.error) setError("Invalid email or password");
    else router.push("/");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center">
        <div className="max-w-md w-full space-y-4">
          <Skeleton width="6rem" className="h-7" />
          <Skeleton width="full" className="h-7" />
          <Skeleton width="full" className="h-7" />
          <Skeleton width="6rem" className="h-7" />
          <Skeleton width="8rem" className="h-7" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center">
      <div className="max-w-md w-full space-y-4">
        <h1 className="text-xl font-bold">Đăng nhập</h1>

        {error && (
          <Callout.Root color="red">
            <Callout.Text>{error}</Callout.Text>
          </Callout.Root>
        )}

        <form onSubmit={handleCredentialsLogin} className="space-y-3">
          <TextField.Root
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField.Root
            placeholder="Mật khẩu"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Flex direction="column" gap="3">
            <Text className="text-sm pl-1">
              Chưa có tài khoản, đăng kí ngay{" "}
              <Link href="/register">tại đây</Link>.
            </Text>
            <Button>Đăng Nhập</Button>
          </Flex>
        </form>

        {providers?.google && (
          <Button
            onClick={() =>
              signIn("google", {
                callbackUrl: "/",
                prompt: "consent select_account",
              })
            }
            className="w-full flex items-center justify-center gap-2 border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 shadow-sm"
            color="violet"
          >
            <FaGoogle className="text-red-500 text-lg" />
            <span>Đăng nhập với Google</span>
          </Button>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
