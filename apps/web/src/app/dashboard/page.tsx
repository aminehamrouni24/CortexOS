'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/Card';
import { Tabs } from '@/components/Tabs';
import { DashboardHeader } from '@/components/DashboardHeader';
import { BarChart3, Zap, MessageSquare, TrendingUp, AlertCircle } from 'lucide-react';

interface DashboardMetric {
  title: string;
  value: string | number;
  change: number;
  icon: React.ReactNode;
}

const metrics: DashboardMetric[] = [
  {
    title: 'Active Agents',
    value: 4,
    change: 12,
    icon: <Zap size={24} />,
  },
  {
    title: 'Tasks Completed',
    value: 1248,
    change: 23,
    icon: <BarChart3 size={24} />,
  },
  {
    title: 'Conversations',
    value: 892,
    change: 18,
    icon: <MessageSquare size={24} />,
  },
  {
    title: 'Processing Power',
    value: '94%',
    change: -2,
    icon: <TrendingUp size={24} />,
  },
];

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState('7d');

  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      content: (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card title={metric.title} value={metric.value} icon={metric.icon}>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm font-semibold ${
                      metric.change >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {metric.change >= 0 ? '+' : ''}
                    {metric.change}%
                  </span>
                  <span className="text-xs text-muted-foreground">vs last week</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ),
    },
    {
      id: 'agents',
      label: 'Agents',
      content: (
        <div className="space-y-4">
          {['AI CTO', 'AI HR', 'AI Sales', 'AI Support'].map((agent, i) => (
            <Card
              key={i}
              title={agent}
              description="Specialized AI agent for business operations"
              interactive
            >
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-sm text-green-600">Active</span>
              </div>
            </Card>
          ))}
        </div>
      ),
    },
    {
      id: 'alerts',
      label: 'Alerts',
      content: (
        <div className="space-y-3">
          <Card
            title="High Memory Usage"
            description="Processing queue is 85% full"
            icon={<AlertCircle className="text-yellow-500" size={20} />}
          />
          <Card
            title="API Rate Limit"
            description="OpenAI API approaching daily limit"
            icon={<AlertCircle className="text-orange-500" size={20} />}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground mt-1">
                Welcome back! Here's your AI operating system status.
              </p>
            </div>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 rounded-lg border border-border bg-background"
            >
              <option value="24h">Last 24 hours</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </select>
          </div>

          {/* Tabs */}
          <Tabs tabs={tabs} />
        </motion.div>
      </main>
    </div>
  );
}
