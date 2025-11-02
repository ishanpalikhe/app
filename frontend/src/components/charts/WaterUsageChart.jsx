import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { mockData } from "@/lib/mockData";

export default function WaterUsageChart({ timeRange }) {
  const data = mockData.getUsageData(timeRange);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis 
          dataKey="date" 
          stroke="hsl(var(--muted-foreground))"
          style={{ fontSize: '12px' }}
        />
        <YAxis 
          stroke="hsl(var(--muted-foreground))"
          style={{ fontSize: '12px' }}
          tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
        />
        <Tooltip 
          contentStyle={{
            backgroundColor: 'hsl(var(--card))',
            border: '1px solid hsl(var(--border))',
            borderRadius: '8px',
            color: 'hsl(var(--foreground))'
          }}
          formatter={(value) => [`${value.toLocaleString()}L`, 'Usage']}
        />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="usage" 
          stroke="hsl(var(--primary))" 
          strokeWidth={2.5}
          dot={{ fill: 'hsl(var(--primary))', r: 4 }}
          activeDot={{ r: 6 }}
          name="Water Usage (L)"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}