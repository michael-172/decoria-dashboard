import { Button } from "@/components/ui/button";
import React from "react";

const IncreaseYourSales = () => {
  return (
    <div className="increase-your-sales">
      <h2 className="title">Increase your sales</h2>
      <div className="description">
        Discover the Proven Methods to Skyrocket Your Sales! Unleash the
        Potential of Your Business and Achieve Remarkable Growth. Whether you
        are a seasoned entrepreneur or just starting out
      </div>
      <Button className="bg-white text-primary hover:text-white cursor-pointer w-[127px] h-[45px]">
        Get Started
      </Button>
    </div>
  );
};

export default IncreaseYourSales;
