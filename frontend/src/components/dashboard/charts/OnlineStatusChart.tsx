import {
  Card,
  CardContent,
  Typography
} from "@mui/material";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip
} from "recharts";

const data = [
  { name: "Online", value: 1221, color: "#22c55e" },
  { name: "Warning", value: 11, color: "#f59e0b" },
  { name: "Offline", value: 8, color: "#ef4444" }
];

export default function OnlineStatusChart() {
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
          TV Status
        </Typography>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              innerRadius={70}
              outerRadius={110}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={entry.color}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}