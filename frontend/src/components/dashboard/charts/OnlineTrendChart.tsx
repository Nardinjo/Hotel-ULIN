import {
  Card,
  CardContent,
  Typography
} from "@mui/material";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

import { onlineTrend } from "../../../data/dashboard";

export default function OnlineTrendChart() {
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
          Online TVs Trend
        </Typography>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={onlineTrend}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="day" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="online"
              stroke="#16a34a"
              strokeWidth={3}
              dot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}