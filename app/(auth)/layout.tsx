import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Decoria Admin Dashboard - Authentication",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col lg:flex-row h-screen">
      {/* Right: Form Section */}
      <div className="lg:w-1/2 flex items-center justify-center p-8">
        {children}
      </div>
      {/* Left: Image Section */}
      <div className="lg:w-1/2 bg-secondary flex flex-col gap-8 items-center justify-center">
        <Image
          width={608}
          height={433}
          quality={100}
          src="/images/login-splash.png"
          alt="Chair"
          className="max-w-full object-cover"
        />

        <h2 className="self-stretch w-[555px] max-w-full mx-auto text-white text-center text-4xl font-semibold leading-[130%] tracking-[-0.36px]">
          Easy-to-Use Dashboard for Managing Your Business.
        </h2>
      </div>
    </div>
  );
}
