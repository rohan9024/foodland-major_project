"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Sample data for chart
const monthlyRevenueData = [
  { name: "Jan", revenue: 4000 },
  { name: "Feb", revenue: 3000 },
  { name: "Mar", revenue: 5000 },
  { name: "Apr", revenue: 2780 },
  { name: "May", revenue: 1890 },
  { name: "Jun", revenue: 2390 },
  { name: "Jul", revenue: 3490 },
  { name: "Aug", revenue: 4000 },
  { name: "Sep", revenue: 2500 },
  { name: "Oct", revenue: 1500 },
  { name: "Nov", revenue: 2000 },
  { name: "Dec", revenue: 5000 },
];

export default function MonthlyRevenueChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={monthlyRevenueData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip formatter={(value) => `$${value}`} />
        <Legend />
        <Bar dataKey="revenue" fill="#8884d8" name="Revenue" />
      </BarChart>
    </ResponsiveContainer>
  );
}
