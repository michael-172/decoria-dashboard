"use client";
import React from "react";
import { Toaster } from "sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import { HeroUIProvider } from "@heroui/react";

const queryClient = new QueryClient();
const ClientProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster richColors position="top-center" closeButton />
      <AntdRegistry>
        <ConfigProvider
          theme={{
            token: {
              controlHeightLG: 52,
              controlHeightSM: 40,
            },
          }}
        >
          <HeroUIProvider>{children}</HeroUIProvider>
        </ConfigProvider>
      </AntdRegistry>
    </QueryClientProvider>
  );
};

export default ClientProviders;
