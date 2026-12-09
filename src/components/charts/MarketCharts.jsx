import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
} from 'recharts';
import { formatINR } from '../../utils/formatters';

export function PriceTrendChart({ data = [] }) {
  return (
    <div style={{ width: '100%', height: 290 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 16, left: 4, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5dfd1" />
          <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#3f5248' }} />
          <YAxis
            tick={{ fontSize: 12, fill: '#3f5248' }}
            tickFormatter={(v) => `₹${v}`}
            width={64}
          />
          <Tooltip
            formatter={(val) => [`${formatINR(val)} / qtl`, '']}
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid #cfc6b2',
              background: '#fffdf9',
              fontSize: '0.88rem',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '0.84rem' }} />
          <Line type="monotone" dataKey="pune" name="Pune APMC (Demo)" stroke="#143D2B" strokeWidth={2.5} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="lasalgaon" name="Nashik / Hub (Demo)" stroke="#2D7A56" strokeWidth={2.5} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="vashi" name="Vashi / Metro (Demo)" stroke="#D49B1A" strokeWidth={2.5} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function NetRealizationBarChart({ comparisons = [] }) {
  const chartData = comparisons.map((c) => ({
    name: c.marketName.replace(' APMC', '').replace(' (Gultekdi)', ''),
    grossValue: c.grossValue,
    netRealization: c.netRealization,
    totalExpenses: c.totalExpenses,
  }));

  return (
    <div style={{ width: '100%', height: 290 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 16, left: 8, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5dfd1" />
          <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#3f5248' }} />
          <YAxis
            tick={{ fontSize: 12, fill: '#3f5248' }}
            tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
            width={62}
          />
          <Tooltip
            formatter={(val) => [formatINR(val), '']}
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid #cfc6b2',
              background: '#fffdf9',
              fontSize: '0.88rem',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '0.84rem' }} />
          <Bar dataKey="grossValue" name="Gross Value (Demo)" fill="#BCE0CD" radius={[6, 6, 0, 0]} />
          <Bar dataKey="netRealization" name="Est. Net Realization (Demo)" fill="#143D2B" radius={[6, 6, 0, 0]} />
          <Bar dataKey="totalExpenses" name="Est. Total Deductions" fill="#D49B1A" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
