"use client"

import React from "react"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MetricGrid } from "@/components/dashboard/metric-card"
import { AIInsights, AIChat } from "@/components/dashboard/ai-insights"
import { DataTable, demoTransactions, transactionColumns } from "@/components/dashboard/data-table"
import {
  LineChart,
  AreaChart,
  BarChart,
  PieChart,
  DonutChart,
  RadarChart,
  FunnelChart,
  GaugeChart,
  ComposedChart,
} from "@/components/charts"
import {
  useRealTimeData,
  generateDemoMetrics,
  generateRevenueData,
  generateTrafficData,
  generateFunnelData,
  generateRadarData,
  generateGaugeData,
  randomChange,
} from "@/hooks/use-real-time-data"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { motion } from "framer-motion"

export default function DashboardPage() {
  // Real-time metrics
  const { data: metrics } = useRealTimeData({
    initialData: generateDemoMetrics(),
    updateInterval: 3000,
    updateFn: (data) =>
      data.map((m) => ({
        ...m,
        value: m.format === "percentage"
          ? Math.max(0.5, Math.min(10, randomChange(m.value, 5)))
          : Math.round(randomChange(m.value, 3)),
        sparklineData: [...(m.sparklineData?.slice(1) || []), Math.random() * 100 + 50],
      })),
  })

  // Real-time revenue data
  const { data: revenueData } = useRealTimeData({
    initialData: generateRevenueData(),
    updateInterval: 5000,
    updateFn: (data) =>
      data.map((d) => ({
        ...d,
        revenue: Math.round(randomChange(d.revenue, 2)),
        profit: Math.round(randomChange(d.profit, 3)),
        expenses: Math.round(randomChange(d.expenses, 2)),
      })),
  })

  // Traffic source data
  const { data: trafficData } = useRealTimeData({
    initialData: generateTrafficData(),
    updateInterval: 4000,
    updateFn: (data) =>
      data.map((d) => ({
        ...d,
        value: Math.round(randomChange(d.value, 5)),
      })),
  })

  // Funnel data
  const { data: funnelData } = useRealTimeData({
    initialData: generateFunnelData(),
    updateInterval: 6000,
    updateFn: (data) =>
      data.map((d) => ({
        ...d,
        value: Math.round(randomChange(d.value, 3)),
      })),
  })

  // Radar data
  const { data: radarData } = useRealTimeData({
    initialData: generateRadarData(),
    updateInterval: 7000,
    updateFn: (data) =>
      data.map((d) => ({
        ...d,
        A: Math.round(randomChange(d.A as number, 5)),
        B: Math.round(randomChange(d.B as number, 5)),
      })),
  })

  // Gauge data
  const { data: gaugeData } = useRealTimeData({
    initialData: generateGaugeData(),
    updateInterval: 2000,
    updateFn: (data) => [{ value: Math.max(0, Math.min(100, Math.round(randomChange(data[0].value, 3)))) }],
  })

  return (
    <div className="flex flex-col">
      <Header
        title="Analytics Dashboard"
        description="Real-time business intelligence at your fingertips"
      />

      <div className="flex-1 space-y-6 p-6">
        {/* KPI Metrics */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <MetricGrid metrics={metrics} />
        </motion.section>

        {/* Main Charts Section */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Revenue Chart - Takes 2 columns */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <Card variant="glass">
              <CardHeader>
                <CardTitle>Revenue Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="area">
                  <TabsList>
                    <TabsTrigger value="area">Area</TabsTrigger>
                    <TabsTrigger value="bar">Bar</TabsTrigger>
                    <TabsTrigger value="composed">Composed</TabsTrigger>
                  </TabsList>
                  <TabsContent value="area">
                    <AreaChart
                      data={revenueData}
                      dataKey={["revenue", "profit"]}
                      height={350}
                      showLegend
                      stacked
                    />
                  </TabsContent>
                  <TabsContent value="bar">
                    <BarChart
                      data={revenueData}
                      dataKey={["revenue", "profit", "expenses"]}
                      height={350}
                      showLegend
                    />
                  </TabsContent>
                  <TabsContent value="composed">
                    <ComposedChart
                      data={revenueData}
                      bars={["revenue"]}
                      lines={["profit"]}
                      areas={["expenses"]}
                      height={350}
                    />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>

          {/* AI Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <AIInsights />
          </motion.div>
        </div>

        {/* Secondary Charts */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Traffic Sources - Donut */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card variant="glass">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Traffic Sources</CardTitle>
              </CardHeader>
              <CardContent>
                <DonutChart data={trafficData} dataKey="value" height={200} />
              </CardContent>
            </Card>
          </motion.div>

          {/* Performance Gauge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card variant="glass">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Performance Score</CardTitle>
              </CardHeader>
              <CardContent>
                <GaugeChart data={gaugeData} dataKey="value" height={200} />
                <p className="text-center text-sm text-slate-500 mt-2">Target: 85%</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Conversion Funnel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card variant="glass">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Conversion Funnel</CardTitle>
              </CardHeader>
              <CardContent>
                <FunnelChart data={funnelData} dataKey="value" height={200} />
              </CardContent>
            </Card>
          </motion.div>

          {/* System Health Radar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Card variant="glass">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">System Health</CardTitle>
              </CardHeader>
              <CardContent>
                <RadarChart data={radarData} dataKey={["A", "B"]} height={200} showLegend />
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Data Table & AI Chat */}
        <div className="grid gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="lg:col-span-2"
          >
            <DataTable
              data={demoTransactions}
              columns={transactionColumns}
              title="Recent Transactions"
              description="A list of all transactions in the last 30 days"
              searchKey="customer"
              pageSize={5}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <AIChat />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
