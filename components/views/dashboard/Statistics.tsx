import React from "react";
import StatisticsCard from "./StatisticsCard";

const Statistics = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <StatisticsCard key={index} />
      ))}
    </div>
  );
};

export default Statistics;
