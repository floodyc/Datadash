"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { useDashboardStore } from "@/stores/dashboard-store"

interface UseRealTimeDataOptions<T> {
  initialData: T
  updateInterval?: number
  updateFn: (data: T) => T
  enabled?: boolean
}

export function useRealTimeData<T>({
  initialData,
  updateInterval = 3000,
  updateFn,
  enabled = true,
}: UseRealTimeDataOptions<T>) {
  const [data, setData] = useState<T>(initialData)
  const { isLive, setLastUpdate } = useDashboardStore()
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const update = useCallback(() => {
    setData((prev) => {
      const newData = updateFn(prev)
      setLastUpdate(new Date())
      return newData
    })
  }, [updateFn, setLastUpdate])

  useEffect(() => {
    if (enabled && isLive) {
      intervalRef.current = setInterval(update, updateInterval)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [enabled, isLive, update, updateInterval])

  const refresh = useCallback(() => {
    update()
  }, [update])

  return { data, refresh, setData }
}

// Generate random change within a percentage range
export function randomChange(value: number, maxPercent: number = 5): number {
  const change = (Math.random() - 0.5) * 2 * (maxPercent / 100)
  return value * (1 + change)
}

// Generate realistic time series data
export function generateTimeSeriesData(
  points: number,
  baseValue: number,
  volatility: number = 0.1
): { name: string; value: number }[] {
  const data: { name: string; value: number }[] = []
  let currentValue = baseValue

  const now = new Date()
  for (let i = points - 1; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 3600000) // 1 hour intervals
    currentValue = randomChange(currentValue, volatility * 100)
    data.push({
      name: date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      value: Math.round(currentValue * 100) / 100,
    })
  }

  return data
}

// Generate demo metrics data
export function generateDemoMetrics() {
  return [
    {
      id: "1",
      name: "Total Revenue",
      value: 1284500 + Math.floor(Math.random() * 50000),
      previousValue: 1184500,
      change: 8.4 + (Math.random() - 0.5) * 2,
      changeType: "increase" as const,
      format: "currency" as const,
      icon: "dollar",
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 100 + 50),
    },
    {
      id: "2",
      name: "Active Users",
      value: 45230 + Math.floor(Math.random() * 1000),
      previousValue: 42100,
      change: 7.4 + (Math.random() - 0.5) * 2,
      changeType: "increase" as const,
      format: "number" as const,
      icon: "users",
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 100 + 50),
    },
    {
      id: "3",
      name: "Conversion Rate",
      value: 3.24 + (Math.random() - 0.5) * 0.5,
      previousValue: 3.12,
      change: 3.8 + (Math.random() - 0.5) * 1,
      changeType: "increase" as const,
      format: "percentage" as const,
      icon: "target",
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 100 + 50),
    },
    {
      id: "4",
      name: "Avg Session",
      value: 4.5 + (Math.random() - 0.5) * 0.5,
      previousValue: 4.8,
      change: -6.3 + (Math.random() - 0.5) * 1,
      changeType: "decrease" as const,
      format: "number" as const,
      unit: "min",
      icon: "activity",
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 100 + 50),
    },
  ]
}

// Generate demo chart data
export function generateRevenueData() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  return months.map((month) => ({
    name: month,
    revenue: Math.floor(Math.random() * 100000) + 50000,
    profit: Math.floor(Math.random() * 40000) + 20000,
    expenses: Math.floor(Math.random() * 30000) + 15000,
  }))
}

export function generateTrafficData() {
  return [
    { name: "Direct", value: 4000 + Math.floor(Math.random() * 1000) },
    { name: "Organic", value: 3000 + Math.floor(Math.random() * 1000) },
    { name: "Referral", value: 2000 + Math.floor(Math.random() * 500) },
    { name: "Social", value: 2780 + Math.floor(Math.random() * 500) },
    { name: "Email", value: 1890 + Math.floor(Math.random() * 300) },
    { name: "Paid", value: 2390 + Math.floor(Math.random() * 500) },
  ]
}

export function generateFunnelData() {
  return [
    { name: "Visitors", value: 10000 + Math.floor(Math.random() * 2000) },
    { name: "Sign Ups", value: 5000 + Math.floor(Math.random() * 1000) },
    { name: "Activated", value: 3000 + Math.floor(Math.random() * 500) },
    { name: "Trial", value: 1500 + Math.floor(Math.random() * 300) },
    { name: "Converted", value: 750 + Math.floor(Math.random() * 150) },
  ]
}

export function generateHeatmapData() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  const hours = Array.from({ length: 24 }, (_, i) => i)

  return days.flatMap((day) =>
    hours.map((hour) => ({
      day,
      hour,
      value: Math.floor(Math.random() * 100),
    }))
  )
}

export function generateRadarData() {
  return [
    { subject: "Performance", A: 120 + Math.random() * 30, B: 110 + Math.random() * 30, fullMark: 150 },
    { subject: "Reliability", A: 98 + Math.random() * 30, B: 130 + Math.random() * 30, fullMark: 150 },
    { subject: "Scalability", A: 86 + Math.random() * 30, B: 130 + Math.random() * 30, fullMark: 150 },
    { subject: "Security", A: 99 + Math.random() * 30, B: 100 + Math.random() * 30, fullMark: 150 },
    { subject: "Usability", A: 85 + Math.random() * 30, B: 90 + Math.random() * 30, fullMark: 150 },
    { subject: "Support", A: 65 + Math.random() * 30, B: 85 + Math.random() * 30, fullMark: 150 },
  ]
}

export function generateScatterData() {
  return Array.from({ length: 50 }, () => ({
    x: Math.floor(Math.random() * 100),
    y: Math.floor(Math.random() * 100),
    z: Math.floor(Math.random() * 1000) + 100,
  }))
}

export function generateGaugeData() {
  return [{ value: 72 + Math.floor(Math.random() * 10) }]
}
