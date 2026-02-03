"use client"

import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkline } from "@/components/charts"
import { cn, formatNumber, formatPercentage } from "@/lib/utils"
import { motion } from "framer-motion"
import {
  TrendingUp,
  TrendingDown,
  Minus,
  DollarSign,
  Users,
  ShoppingCart,
  Eye,
  Activity,
  Zap,
  Target,
  BarChart3,
} from "lucide-react"
import type { Metric } from "@/types/dashboard"

const iconMap: Record<string, React.ElementType> = {
  dollar: DollarSign,
  users: Users,
  cart: ShoppingCart,
  eye: Eye,
  activity: Activity,
  zap: Zap,
  target: Target,
  chart: BarChart3,
}

interface MetricCardProps {
  metric: Metric
  className?: string
  variant?: "default" | "gradient" | "glass"
  size?: "sm" | "md" | "lg"
}

export function MetricCard({
  metric,
  className,
  variant = "default",
  size = "md",
}: MetricCardProps) {
  const {
    name,
    value,
    previousValue,
    change,
    changeType,
    unit,
    format = "number",
    icon,
    color,
    sparklineData,
  } = metric

  const Icon = icon ? iconMap[icon] || Activity : Activity

  const formattedValue = React.useMemo(() => {
    if (format === "currency") {
      return formatNumber(value, { currency: "USD" })
    }
    if (format === "percentage") {
      return `${value.toFixed(1)}%`
    }
    return formatNumber(value, { compact: value >= 10000 })
  }, [value, format])

  const getTrendIcon = () => {
    if (changeType === "increase") return TrendingUp
    if (changeType === "decrease") return TrendingDown
    return Minus
  }

  const TrendIcon = getTrendIcon()

  const sizeClasses = {
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  }

  const valueSizeClasses = {
    sm: "text-2xl",
    md: "text-3xl",
    lg: "text-4xl",
  }

  return (
    <Card
      variant={variant}
      hover
      className={cn(
        "relative overflow-hidden",
        className
      )}
    >
      <CardContent className={cn(sizeClasses[size], "h-full")}>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              {name}
            </p>
            <motion.p
              key={value}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "font-bold tracking-tight text-slate-900 dark:text-white",
                valueSizeClasses[size]
              )}
            >
              {formattedValue}
              {unit && <span className="text-lg font-normal text-slate-500 ml-1">{unit}</span>}
            </motion.p>
            {change !== undefined && (
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    changeType === "increase"
                      ? "success"
                      : changeType === "decrease"
                      ? "destructive"
                      : "secondary"
                  }
                  className="gap-1"
                >
                  <TrendIcon className="h-3 w-3" />
                  {formatPercentage(change)}
                </Badge>
                {previousValue !== undefined && (
                  <span className="text-xs text-slate-500">
                    vs {formatNumber(previousValue, { compact: true })}
                  </span>
                )}
              </div>
            )}
          </div>
          <div
            className={cn(
              "rounded-xl p-3",
              color ? `bg-${color}-100 dark:bg-${color}-900/20` : "bg-indigo-100 dark:bg-indigo-900/20"
            )}
          >
            <Icon
              className={cn(
                "h-6 w-6",
                color ? `text-${color}-600 dark:text-${color}-400` : "text-indigo-600 dark:text-indigo-400"
              )}
            />
          </div>
        </div>
        {sparklineData && sparklineData.length > 0 && (
          <div className="mt-4">
            <Sparkline
              data={sparklineData}
              width={200}
              height={40}
              color={
                changeType === "increase"
                  ? "#10b981"
                  : changeType === "decrease"
                  ? "#ef4444"
                  : "#6366f1"
              }
            />
          </div>
        )}
      </CardContent>
      {/* Decorative gradient */}
      <div
        className={cn(
          "absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-10",
          color ? `bg-${color}-500` : "bg-indigo-500"
        )}
      />
    </Card>
  )
}

interface MetricGridProps {
  metrics: Metric[]
  columns?: 2 | 3 | 4 | 5
  className?: string
}

export function MetricGrid({ metrics, columns = 4, className }: MetricGridProps) {
  const gridCols = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    5: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5",
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className={cn("grid gap-4", gridCols[columns], className)}
    >
      {metrics.map((metric, index) => (
        <motion.div
          key={metric.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        >
          <MetricCard metric={metric} />
        </motion.div>
      ))}
    </motion.div>
  )
}
