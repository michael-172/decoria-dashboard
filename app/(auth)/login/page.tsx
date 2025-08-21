"use client";
import Title from "@/components/shared/Title";
import React from "react";
import * as yup from "yup";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { LoginSchema } from "@/lib/validations/login.validations";
import Image from "next/image";
import { useAuthMutations } from "@/hooks/auth/useAuthMutatuins";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import GeneralInput from "@/components/shared/GeneralInput";
import { Checkbox, Form } from "antd";

const Page = () => {
  const { login, isLoggingIn } = useAuthMutations();

  const loginSchema = LoginSchema();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<yup.InferType<typeof loginSchema>>({
    resolver: yupResolver(loginSchema),
    defaultValues: {},
    mode: "onSubmit",
  });

  async function onSubmit(values: yup.InferType<typeof loginSchema>) {
    await login(values);
  }

  return (
    <div className="flex flex-col w-full  max-w-md space-y-4">
      <div className="flex flex-col gap-6">
        <div className="flex justify-start">
          <Image
            src="/images/Logo-Transparent.png"
            alt="logo"
            width={100}
            height={100}
          />
        </div>
        <Title
          fontSize="text-[40px]"
          fontWeight="font-medium"
          leading="leading-tight"
          additionalStyles="text-primary"
        >
          Sign In
        </Title>

        <p>
          Sign in to your account to continue using Decoria Admin Dashboard.
        </p>
      </div>
      <Form onFinish={handleSubmit(onSubmit)}>
        <GeneralInput
          control={control}
          name="email"
          type="text"
          label="Email"
          placeholder="Enter Your Email"
          error={errors.email}
        />
        <GeneralInput
          control={control}
          name="password"
          type="password"
          label="Password"
          placeholder="Enter Your Password"
          error={errors.password}
        />
        <div className="flex items-center justify-between">
          <Form.Item name="remember" valuePropName="checked">
            <Checkbox>Remember me</Checkbox>
          </Form.Item>
          <Link href="/forgot-password" className="text-sm text-primary">
            Forgot Password?
          </Link>
        </div>
        <Button
          disabled={isLoggingIn}
          className="w-full h-[48px] cursor-pointer"
          type="submit"
        >
          {isLoggingIn ? (
            <Loader2 width={20} className="animate-spin" />
          ) : (
            "Submit"
          )}
        </Button>
      </Form>
    </div>
  );
};

export default Page;
