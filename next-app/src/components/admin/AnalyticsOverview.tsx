'use client';

import React, { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

interface SummaryData {
  catalogStats: {
    totalProducts: number;
    totalCakes: number;
    bestsellers: number;
    express2hr: number;
    sameDay: number;
    nextDay: number;
  };
  orderMetrics: {
    totalOrders: number;
    totalRevenue: number;
    aov: number;
    paidOrders: number;
  };
  channels: Array<{ channel: string; orders: number; revenue: number }>;
  topLocalities: Array<{ locality: string; orders: number }>;
}

export default function AnalyticsOverview() {
  const [data, setData] = useState<SummaryData | null>(null);

  useEffect(() => {
    fetch('/api/analytics/summary')
      .then((r) => r.json())
      .then((res) => {
        if (res.success && res.data) setData(res.data);
      })
      .catch(() => {});
  }, []);

  if (!data) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-6 text-xs text-gray-500">
        Loading live attribution &amp; catalog analytics...
      </div>
    );
  }

  const deliveryChartData = [
    { name: 'Total Cakes', count: data.catalogStats.totalCakes },
    { name: 'Same Day', count: data.catalogStats.sameDay },
    { name: '2-Hr Express', count: data.catalogStats.express2hr },
    { name: 'Bestsellers', count: data.catalogStats.bestsellers },
    { name: 'Next Day', count: data.catalogStats.nextDay },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-gray-900">
            Live Attribution &amp; Catalog Pipeline
          </h3>
          <p className="text-xs text-gray-500">
            Real-time metrics from `/api/analytics/summary`
          </p>
        </div>
        <div className="flex gap-3 text-xs font-semibold">
          <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700">
            AOV: ₹{data.orderMetrics.aov.toLocaleString('en-IN')}
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">
            Paid Orders: {data.orderMetrics.paidOrders}
          </span>
        </div>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={deliveryChartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="count" fill="#D81B60" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
