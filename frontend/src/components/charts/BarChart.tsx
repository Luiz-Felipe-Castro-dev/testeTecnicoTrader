import type { ApexOptions } from "apexcharts";
import ReactApexChart from "react-apexcharts";

type DataOnDate = {
  date: string;
  value: number;
};

function BarChart(props: { series: DataOnDate[] }) {
  const state = {
    series: [
      {
        name: "sales",
        data: props.series.map((v) => ({ x: v.date, y: v.value })),
      },
    ],
    options: {
      theme: {
        mode: window.matchMedia("(prefers-color-scheme: dark)") ? "dark" : "light",
      },
      chart: {
        type: "bar",
        height: 380,
      },
      xaxis: {
        type: "category",
        group: {
          style: {
            fontSize: "10px",
            fontWeight: 700,
          },
        },
      },
    } satisfies ApexOptions,
  };

  return (
    <>
      <div className="flex flex-col">
        <h1 className="text-lg font-bold">Sign ups</h1>
        <div id="chart">
          <ReactApexChart
            options={state.options}
            series={state.series}
            type="bar"
            width={380}
          />
        </div>
      </div>
    </>
  );
}

export default BarChart;
