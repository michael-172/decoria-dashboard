import CreateProduct from "@/components/forms/CreateProduct";
import React from "react";

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const parameters = await params;
  console.log(parameters.id, "ID");
  return (
    <div>
      <CreateProduct id={String(parameters.id)} />
    </div>
  );
};

export default Page;
