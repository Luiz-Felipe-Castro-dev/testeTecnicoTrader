import type { ApexOptions } from "apexcharts";
import React from "react";
import ReactApexChart from "react-apexcharts";

function PizzaChart(props: { series: number[]; labels: string[] }) {
  const [state] = React.useState({
    series: props.series,
    options: {
      theme: {
        mode: window.matchMedia("(prefers-color-scheme: dark)")
          ? "dark"
          : "light",
      },
      chart: {
        width: 380,
        type: "pie",
      },
      labels: props.labels,
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200,
            },
            legend: {
              position: "bottom",
            },
          },
        },
      ],
    } satisfies ApexOptions,
  });

  return (
    <>
      <div className="flex flex-col">
        <h1 className="text-lg font-bold">Customer Purchases</h1>
        <div id="chart">
          <ReactApexChart
            options={state.options}
            series={state.series}
            type="pie"
            width={380}
          />
        </div>
      </div>
    </>
  );
}

export default PizzaChart;
