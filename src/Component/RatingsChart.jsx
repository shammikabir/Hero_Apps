import React from "react";
import useCustomHook from "../hooks/useCustomHook";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useParams } from "react-router";

const RatingsChart = () => {
  const { id } = useParams();
  const { apps, loading } = useCustomHook();
  if (loading) return <p>Loading.......</p>;

  const app = apps.find((p) => p.id === Number(id));
  console.log(app);
  const chartData = app?.ratings || [];
  const BarchartData = chartData.map((a) => {
    const ratingsData = {
      name: a.name,
      count: a.count,
    };
    return ratingsData;
  });
  console.log(Array.isArray(BarchartData));
  return (
    <div>
      <div style={{ width: "85vw", height: "400px", margin: "auto" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={BarchartData}
            layout="vertical"
            margin={{ top: 10, right: 10, left: 0, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" reversed />
            <Tooltip />
            <Bar dataKey="count" fill="#FF8811" barSize={25} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RatingsChart;
