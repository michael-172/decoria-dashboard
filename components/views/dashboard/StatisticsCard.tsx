import Image from "next/image";
import React from "react";

const StatisticsCard = () => {
  return (
    <div className="statistics-card">
      {" "}
      <div className="flex items-center justify-between gap-1 w-full">
        <p className="text-[color:var(--Neutral-900,#3D3D3D)] text-xs font-semibold leading-[140%]">
          Total Customer{" "}
        </p>
        <Image
          src="/icons/arrow-up-right.svg"
          width={24}
          height={24}
          alt="Arrow Up Right"
        />
      </div>
      <div className="flex items-center justify-between w-full">
        <p className="text-primary text-3xl font-semibold leading-[130%]">
          5.000
        </p>
        <p className="text-[color:var(--Neutral-500,#737373)] text-xs font-normal leading-[140%]">
          From last week
        </p>
      </div>
    </div>
  );
};

export default StatisticsCard;
