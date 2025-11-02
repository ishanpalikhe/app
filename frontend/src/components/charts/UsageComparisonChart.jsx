import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { mockData } from "@/lib/mockData";

export default function UsageComparisonChart({ timeRange }) {
  const data = mockData.getComparisonData(timeRange);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis 
          dataKey="period" 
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
          formatter={(value) => [`${value.toLocaleString()}L`, '']}
        />
        <Legend />
        <Bar 
          dataKey="current" 
          fill="hsl(var(--primary))" 
          radius={[8, 8, 0, 0]}
          name="Current Period"
        />
        <Bar 
          dataKey="previous" 
          fill="hsl(var(--accent))" 
          radius={[8, 8, 0, 0]}
          name="Previous Period"
        />
      </BarChart>
    </ResponsiveContainer>
  );
}