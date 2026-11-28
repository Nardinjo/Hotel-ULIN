import {
  Card,
  CardContent,
  Typography
} from "@mui/material";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";

import { brands } from "../../../data/dashboard";

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#7c3aed",
  "#ef4444"
];

export default function DeviceBrandChart() {
  return (
    <Card
      sx={{
        height: 380,
        borderRadius: 4,
        boxShadow: "0 12px 35px rgba(0,0,0,.08)"
      }}
    >
      <CardContent>
        <Typography
          variant="h6"
          fontWeight={700}
          mb={2}
        >
          TV Brands
        </Typography>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={brands}
              dataKey="value"
              nameKey="name"
              outerRadius={105}
            >
              {brands.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}