'use client';

import { DollarSign, ShoppingCart, Users, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { formatNumber } from '@/lib/mock-data';
import { useB94Store } from '@/components/b94-store';

const kpis = [
  { label: 'Revenue', value: 24680, change: 12.5, up: true, icon: DollarSign, color: '#00ba7c' },
  { label: 'Orders', value: 834, change: 8.2, up: true, icon: ShoppingCart, color: '#1d9bf0' },
  { label: 'Customers', value: 4521, change: -2.1, up: false, icon: Users, color: '#f91880' },
  { label: 'Conversion', value: 3.4, change: 0.8, up: true, icon: TrendingUp, color: '#ffd400', suffix: '%' },
];

const quickActions = [
  { label: 'CRM', sublabel: 'Leads & deals', color: '#1d9bf0' },
  { label: 'Ads', sublabel: 'Campaigns', color: '#f91880' },
  { label: 'Salary', sublabel: 'Payroll', color: '#00ba7c' },
  { label: 'Affiliates', sublabel: 'Partners', color: '#7856ff' },
];

const revenueData = [
  { month: 'Jan', value: 65 },
  { month: 'Feb', value: 78 },
  { month: 'Mar', value: 52 },
  { month: 'Apr', value: 90 },
  { month: 'May', value: 85 },
  { month: 'Jun', value: 110 },
  { month: 'Jul', value: 95 },
];

const recentOrders = [
  { id: '#4521', customer: 'Sarah Chen', product: 'Premium Toolkit', amount: 49.99, status: 'Delivered' },
  { id: '#4520', customer: 'Marcus Johnson', product: 'AI Masterclass', amount: 29.99, status: 'Processing' },
  { id: '#4519', customer: 'Emma Wilson', product: 'Album Download', amount: 9.99, status: 'Delivered' },
  { id: '#4518', customer: 'David Park', product: 'Fitness Challenge', amount: 19.99, status: 'Shipped' },
  { id: '#4517', customer: 'Lisa Zhang', product: 'Full-Stack Bundle', amount: 99.99, status: 'Processing' },
];

export function BusinessDashboardScreen() {
  const { goBack } = useB94Store();
  const maxValue = Math.max(...revenueData.map((d) => d.value));

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-white/[0.06] px-4 py-3 flex items-center gap-3">
        <button onClick={goBack} className="p-1.5 rounded-full hover:bg-white/[0.06] transition-colors">
          <svg className="w-5 h-5 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-gray-200">Business Dashboard</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-3">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="p-4 rounded-2xl bg-zinc-900 border border-white/[0.06]">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg" style={{ backgroundColor: `${kpi.color}15` }}>
                  <kpi.icon className="w-5 h-5" style={{ color: kpi.color }} />
                </div>
                <div className={`flex items-center gap-0.5 text-[13px] font-semibold ${kpi.up ? 'text-green-500' : 'text-red-500'}`}>
                  {kpi.up ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {kpi.change}%
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-200">
                {kpi.suffix ? kpi.value : '$'}{formatNumber(kpi.value)}
              </p>
              <p className="text-gray-500 text-[13px] mt-0.5">{kpi.label}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-[15px] font-bold text-gray-200 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-4 gap-2">
            {quickActions.map((action) => (
              <button
                key={action.label}
                className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-zinc-900 border border-white/[0.06] hover:bg-zinc-800 transition-colors"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: action.color }}
                >
                  {action.label[0]}
                </div>
                <span className="text-[13px] font-medium text-gray-300">{action.label}</span>
                <span className="text-[11px] text-gray-600">{action.sublabel}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="p-4 rounded-2xl bg-zinc-900 border border-white/[0.06]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-bold text-gray-200">Revenue</h3>
            <span className="text-green-500 text-[13px] font-semibold">+12.5% vs last month</span>
          </div>
          <div className="flex items-end gap-2 h-40">
            {revenueData.map((bar) => (
              <div key={bar.month} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-lg bg-[#1d9bf0] transition-all hover:bg-blue-400 min-h-[4px]"
                  style={{ height: `${(bar.value / maxValue) * 100}%` }}
                />
                <span className="text-[11px] text-gray-500">{bar.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="p-4 rounded-2xl bg-zinc-900 border border-white/[0.06]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[15px] font-bold text-gray-200">Recent Orders</h3>
            <button className="text-[#1d9bf0] text-[13px] font-semibold hover:underline">View All</button>
          </div>
          <div className="space-y-2">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between py-2 border-b border-white/[0.06] last:border-0">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] text-gray-500">{order.id}</span>
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      order.status === 'Delivered' ? 'bg-green-500/10 text-green-500' :
                      order.status === 'Processing' ? 'bg-yellow-500/10 text-yellow-500' :
                      'bg-blue-500/10 text-blue-500'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-[14px] text-gray-300 truncate">{order.product}</p>
                  <p className="text-[12px] text-gray-500">{order.customer}</p>
                </div>
                <span className="text-[15px] font-bold text-gray-200 shrink-0">${order.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
