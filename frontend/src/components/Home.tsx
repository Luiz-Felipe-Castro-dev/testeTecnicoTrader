import "./../App.css";
import { useEffect, useState } from "react";
import { getCookie } from "../utils/cookie";
import PizzaChart from "./charts/PizzaChart";
import BarChart from "./charts/BarChart";

const API_URL = import.meta.env.VITE_API_URL;

function Home() {
  const [list, setList] = useState([]);
  const [paragraph, setParagraph] = useState("");

  //todo: refactor
  async function getData() {
    const token = getCookie("token");
    if (!token) {
      window.location.href = "/login";
      return;
    }
    const res = await fetch(`${API_URL}/statistics`, { headers: { "authorization": token } });
    if (res.ok) {
      const data = await res.json();
      setList(data);
    } else {
      alert("Erro");
    }
  }

  async function getGPT() {
    const token = getCookie("token");
    if (!token) {
      window.location.href = "/login";
      return;
    }
    const res = await fetch(`${API_URL}/chatgpt`, { method: "POST",headers: { "authorization": token } })
    if (res.ok) {
      const resJson = await res.json();
      const text = resJson.output[0].content[0].text;
      setParagraph(text);
    } else {
      alert("Erro");
    }
  }
  useEffect(() => {
    getData();
    getGPT()
  }, []);

  return (
    <>
      <div className="flex flex-row w-full">
        <div className="flex flex-col m-auto p-8 bg-soft-white gap-4">
          <p className="text-center">teste</p>

          <div className="flex flex-row gap-4">
            <PizzaChart
              series={[23, 44, 33]}
              labels={["20-50", "50-80", "80+"]}
            />
            <PizzaChart
              series={[23, 44, 33]}
              labels={["20-50", "50-80", "80+"]}
            />
          </div>
          <div className="flex flex-row gap-4">
            <BarChart
              series={list}
            />
            <BarChart
              series={list}
            />
          </div>
          <div className="mx-4">
            <p className="p-4 w-0 min-w-full bg-soft-white rounded-lg ">
              <span
                className="text-transparent font-bold bg-gradient-to-r from-purple-500 via-pink-600 to-red-500 bg-clip-text
                text-shadow-lg text-lg pr-1"
              >
                AI Insight:
              </span>
              {paragraph}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
