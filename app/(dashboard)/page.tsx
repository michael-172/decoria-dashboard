import {
  IncreaseYourSales,
  SalesPerYear,
  SalesTarget,
  Statistics,
} from "@/components/views/dashboard";
import ProductsTable from "@/components/views/dashboard/ProductsTable";

export default function Home() {
  return (
    <div className="flex flex-col w-full gap-[22px]">
      <div className="flex flex-wrap gap-[22px] h-full">
        <div className="flex-1 flex flex-col gap-[22px]">
          <SalesTarget />
          <SalesPerYear />
        </div>
        <div className="flex-1 flex flex-col gap-[22px]">
          <Statistics />
          <IncreaseYourSales />
        </div>
      </div>
      <ProductsTable />
    </div>
  );
}
