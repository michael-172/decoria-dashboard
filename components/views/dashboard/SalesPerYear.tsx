"use client";
import Image from "next/image";
import React from "react";
import dynamic from "next/dynamic";
import type { ApexOptions } from "apexcharts";
import type { Props as ReactApexChartProps } from "react-apexcharts";

// ApexCharts runs only on the client; dynamic import avoids SSR issues
const Chart = dynamic<ReactApexChartProps>(() => import("react-apexcharts"), {
  ssr: false,
});

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// Dummy series shaped to loosely resemble the reference image
const series = [
  {
    name: "Average item per sale",
    data: [15, 28, 24, 22, 30, 36, 33, 27, 35, 38, 45, 52],
  },
  {
    name: "Average year value",
    data: [12, 20, 18, 32, 34, 29, 31, 28, 36, 37, 43, 50],
  },
];

const options: ApexOptions = {
  chart: {
    type: "line",
    toolbar: { show: false },
    zoom: { enabled: false },
    foreColor: "#6B7280", // neutral-500 for axes/labels
  },
  stroke: {
    curve: "smooth",
    width: [3, 3],
    dashArray: [0, 6], // second line dashed
  },
  colors: ["#B2FF00", "#1D4ED8"], // lime + blue
  grid: {
    borderColor: "#E5E7EB",
    strokeDashArray: 4,
    yaxis: { lines: { show: true } },
    xaxis: { lines: { show: false } },
  },
  markers: { size: 0 },
  dataLabels: { enabled: false },
  legend: {
    show: true,
    position: "top",
    horizontalAlign: "left",
    fontSize: "12px",
    markers: { size: 10 },
  },
  xaxis: {
    categories: months,
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { colors: "#6B7280" } },
  },
  yaxis: {
    tickAmount: 5,
    labels: {
      formatter: (val: number) => `$ ${Math.round(val)}k`,
    },
  },
  tooltip: {
    theme: "light",
    x: { show: true },
    y: {
      formatter: (val: number) => `$ ${val.toLocaleString()}k`,
    },
  },
  annotations: {
    xaxis: [
      {
        x: "Jul",
        strokeDashArray: 0,
        borderColor: "#60A5FA",
        label: {
          borderColor: "#60A5FA",
          style: { color: "#0B1220", background: "#DBEAFE", fontWeight: 600 },
          text: "Average year value\n$ 339,091,888",
          offsetY: -40,
        },
      },
    ],
    // Small callout like the screenshot, floated above around June
    points: [
      {
        x: "Jun",
        // Use value from second series in June
        y: series[1].data[5],
        marker: { size: 0 },
        label: {
          text: "Average item persale\n$ 211,411,223",
          style: { background: "#fff", color: "#0B1220", fontWeight: 700 },
          borderColor: "#93C5FD",
          borderWidth: 1,
          offsetY: -50,
        },
      },
    ],
  },
};

const SalesPerYear = () => {
  return (
    <div className="dashboard-chart1">
      <div className="w-full flex items-start justify-between">
        <div className="flex-1 flex flex-col gap-3">
          <p className="text-[color:var(--Neutral-900,#3D3D3D)] text-base font-semibold leading-[140%]">
            Your Sales this year
          </p>
        </div>
        <div className="flex items-center gap-1">
          <p className="text-[color:var(--Neutral-900,#3D3D3D)] text-xs font-semibold leading-[140%]">
            Show All
          </p>
          <Image
            src="/icons/arrow-up-right.svg"
            width={24}
            height={24}
            alt="Arrow Up Right"
          />
        </div>
      </div>

      {/* Chart */}
      <div className="w-full" style={{ height: 250 }}>
        <Chart options={options} series={series} type="line" height={250} />
      </div>
    </div>
  );
};

export default SalesPerYear;
