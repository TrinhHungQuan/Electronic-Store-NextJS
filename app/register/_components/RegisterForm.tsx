"use client";

import ErrorMessage from "@/app/components/ErrorMessage";
import Link from "@/app/components/Link";
import Spinner from "@/app/components/Spinner";
import { registerSchema, RegisterFormData } from "@/app/validationSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Callout, Flex, TextField, Text } from "@radix-ui/themes";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface Props {
  title: String;
}

const RegisterForm = ({ title }: Props) => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const [error, setError] = useState();
  const [isSubmitting, setSubmitting] = useState(false);

  const onSubmit = handleSubmit(async (data) => {
    try {
      setSubmitting(true);
      await axios.post("/api/register", {
        name: data.name,
        email: data.email,
        password: data.password,
      });
      router.push("/api/auth/signin");
      router.refresh();
    } catch (err: any) {
      setSubmitting(false);
      setError(err.response?.data?.error || "An unexpected error occurred.");
    }
  });

  return (
    <div className="flex items-center justify-center">
      <div className="max-w-md space-y-3 w-full">
        <p className="text-xl font-bold">{title}</p>

        {error && (
          <Callout.Root className="mb-5" color="red">
            {error}
          </Callout.Root>
        )}

        <form className="space-y-3" onSubmit={onSubmit}>
          <TextField.Root
            placeholder="Email"
            type="email"
            {...register("email")}
          />
          {errors.email && (
            <div className="rounded-md bg-red-50 px-2 py-1">
              <ErrorMessage>{errors.email.message}</ErrorMessage>
            </div>
          )}

          <TextField.Root placeholder="Họ và Tên" {...register("name")} />
          {errors.name && (
            <div className="rounded-md bg-red-50 px-2 py-1">
              <ErrorMessage>{errors.name.message}</ErrorMessage>
            </div>
          )}

          <TextField.Root
            placeholder="Mật khẩu"
            type="password"
            {...register("password")}
          />
          {errors.password && (
            <div className="rounded-md bg-red-50 px-2 py-1">
              <ErrorMessage>{errors.password.message}</ErrorMessage>
            </div>
          )}

          <TextField.Root
            placeholder="Xác nhận mật khẩu"
            type="password"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword && (
            <div className="rounded-md bg-red-50 px-2 py-1">
              <ErrorMessage>{errors.confirmPassword.message}</ErrorMessage>
            </div>
          )}

          <Flex direction="column" gap="3">
            <Text className="text-sm pl-1">
              Đã có tài khoản, đăng nhập ngay{" "}
              <Link href="/api/auth/signin">tại đây</Link>.
            </Text>
            <Button disabled={isSubmitting}>
              Đăng Ký {isSubmitting && <Spinner />}
            </Button>
          </Flex>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;
