"use client";
import { Slider } from "antd";
import React from "react";

const SalesTarget = () => {
  return (
    <div className="sales-target-box">
      <h4 className="sales-target-header">Sales Target</h4>
      <div className="flex items-center w-full justify-between">
        <div className="flex flex-col gap-1">
          <span className="sales-target-label">In Progress</span>
          <p className="sales-target-value">$231,032,444</p>
        </div>
        <div className="flex flex-col gap-1">
          <span className="sales-target-label">Sales Target</span>
          <p className="sales-target-value">$500,000,000</p>
        </div>
      </div>

      <Slider
        style={{
          width: "100%",
          margin: "0",
        }}
        classNames={{
          handle: "custom-handle",
        }}
        styles={{
          track: {
            backgroundColor: "var(--primary)",
            height: "16px",
            borderRadius: "30px",
          },
          rail: {
            height: "16px",
            borderRadius: "30px",
            backgroundColor: "#E7E7E7",
          },
        }}
        defaultValue={30}
        max={100}
      />
    </div>
  );
};

export default SalesTarget;
