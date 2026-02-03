"use client"

import React from "react"
import {
  LineChart as RechartsLineChart,
  Line,
  AreaChart as RechartsAreaChart,
  Area,
  BarChart as RechartsBarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  ScatterChart as RechartsScatterChart,
  Scatter,
  RadarChart as RechartsRadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  RadialBarChart as RechartsRadialBarChart,
  RadialBar,
  Treemap as RechartsTreemap,
  FunnelChart as RechartsFunnelChart,
  Funnel,
  LabelList,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart as RechartsComposedChart,
} from "recharts"
import { colors, cn, formatNumber } from "@/lib/utils"
import { motion } from "framer-motion"

interface BaseChartProps {
  data: Record<string, unknown>[]
  height?: number
  className?: string
  showGrid?: boolean
  showTooltip?: boolean
  showLegend?: boolean
  animate?: boolean
}

interface LineChartProps extends BaseChartProps {
  dataKey: string | string[]
  xAxisKey?: string
  strokeWidth?: number
  curved?: boolean
  dot?: boolean
}

export function LineChart({
  data,
  dataKey,
  xAxisKey = "name",
  height = 300,
  className,
  showGrid = true,
  showTooltip = true,
  showLegend = false,
  animate = true,
  strokeWidth = 2,
  curved = true,
  dot = false,
}: LineChartProps) {
  const keys = Array.isArray(dataKey) ? dataKey : [dataKey]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("w-full", className)}
    >
      <ResponsiveContainer width="100%" height={height}>
        <RechartsLineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />}
          <XAxis
            dataKey={xAxisKey}
            tick={{ fontSize: 12, fill: "#64748b" }}
            tickLine={false}
            axisLine={{ stroke: "#e2e8f0" }}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "#64748b" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => formatNumber(value, { compact: true })}
          />
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
              formatter={(value) => [formatNumber(Number(value)), ""]}
            />
          )}
          {showLegend && <Legend />}
          {keys.map((key, index) => (
            <Line
              key={key}
              type={curved ? "monotone" : "linear"}
              dataKey={key}
              stroke={colors.chart[index % colors.chart.length]}
              strokeWidth={strokeWidth}
              dot={dot}
              isAnimationActive={animate}
              animationDuration={1000}
            />
          ))}
        </RechartsLineChart>
      </ResponsiveContainer>
    </motion.div>
  )
}

interface AreaChartProps extends BaseChartProps {
  dataKey: string | string[]
  xAxisKey?: string
  stacked?: boolean
  gradient?: boolean
}

export function AreaChart({
  data,
  dataKey,
  xAxisKey = "name",
  height = 300,
  className,
  showGrid = true,
  showTooltip = true,
  showLegend = false,
  animate = true,
  stacked = false,
  gradient = true,
}: AreaChartProps) {
  const keys = Array.isArray(dataKey) ? dataKey : [dataKey]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("w-full", className)}
    >
      <ResponsiveContainer width="100%" height={height}>
        <RechartsAreaChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <defs>
            {keys.map((key, index) => (
              <linearGradient key={key} id={`gradient-${key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors.chart[index % colors.chart.length]} stopOpacity={0.3} />
                <stop offset="95%" stopColor={colors.chart[index % colors.chart.length]} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />}
          <XAxis
            dataKey={xAxisKey}
            tick={{ fontSize: 12, fill: "#64748b" }}
            tickLine={false}
            axisLine={{ stroke: "#e2e8f0" }}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "#64748b" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => formatNumber(value, { compact: true })}
          />
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
              formatter={(value) => [formatNumber(Number(value)), ""]}
            />
          )}
          {showLegend && <Legend />}
          {keys.map((key, index) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stackId={stacked ? "1" : undefined}
              stroke={colors.chart[index % colors.chart.length]}
              fill={gradient ? `url(#gradient-${key})` : colors.chart[index % colors.chart.length]}
              fillOpacity={gradient ? 1 : 0.3}
              isAnimationActive={animate}
              animationDuration={1000}
            />
          ))}
        </RechartsAreaChart>
      </ResponsiveContainer>
    </motion.div>
  )
}

interface BarChartProps extends BaseChartProps {
  dataKey: string | string[]
  xAxisKey?: string
  stacked?: boolean
  horizontal?: boolean
}

export function BarChart({
  data,
  dataKey,
  xAxisKey = "name",
  height = 300,
  className,
  showGrid = true,
  showTooltip = true,
  showLegend = false,
  animate = true,
  stacked = false,
  horizontal = false,
}: BarChartProps) {
  const keys = Array.isArray(dataKey) ? dataKey : [dataKey]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("w-full", className)}
    >
      <ResponsiveContainer width="100%" height={height}>
        <RechartsBarChart
          data={data}
          layout={horizontal ? "vertical" : "horizontal"}
          margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
        >
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />}
          {horizontal ? (
            <>
              <XAxis
                type="number"
                tick={{ fontSize: 12, fill: "#64748b" }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => formatNumber(value, { compact: true })}
              />
              <YAxis
                dataKey={xAxisKey}
                type="category"
                tick={{ fontSize: 12, fill: "#64748b" }}
                tickLine={false}
                axisLine={{ stroke: "#e2e8f0" }}
                width={80}
              />
            </>
          ) : (
            <>
              <XAxis
                dataKey={xAxisKey}
                tick={{ fontSize: 12, fill: "#64748b" }}
                tickLine={false}
                axisLine={{ stroke: "#e2e8f0" }}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#64748b" }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => formatNumber(value, { compact: true })}
              />
            </>
          )}
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
              formatter={(value) => [formatNumber(Number(value)), ""]}
              cursor={{ fill: "rgba(99, 102, 241, 0.1)" }}
            />
          )}
          {showLegend && <Legend />}
          {keys.map((key, index) => (
            <Bar
              key={key}
              dataKey={key}
              stackId={stacked ? "1" : undefined}
              fill={colors.chart[index % colors.chart.length]}
              radius={[4, 4, 0, 0]}
              isAnimationActive={animate}
              animationDuration={1000}
            />
          ))}
        </RechartsBarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}

interface PieChartProps extends BaseChartProps {
  dataKey: string
  nameKey?: string
  innerRadius?: number
  outerRadius?: number
  showLabel?: boolean
}

export function PieChart({
  data,
  dataKey,
  nameKey = "name",
  height = 300,
  className,
  showTooltip = true,
  showLegend = true,
  animate = true,
  innerRadius = 0,
  outerRadius = 80,
  showLabel = false,
}: PieChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={cn("w-full", className)}
    >
      <ResponsiveContainer width="100%" height={height}>
        <RechartsPieChart>
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
              formatter={(value) => [formatNumber(Number(value)), ""]}
            />
          )}
          {showLegend && <Legend />}
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            paddingAngle={2}
            dataKey={dataKey}
            nameKey={nameKey}
            isAnimationActive={animate}
            animationDuration={1000}
            label={showLabel ? ({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%` : false}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={colors.chart[index % colors.chart.length]} />
            ))}
          </Pie>
        </RechartsPieChart>
      </ResponsiveContainer>
    </motion.div>
  )
}

export function DonutChart(props: PieChartProps) {
  return <PieChart {...props} innerRadius={60} outerRadius={80} />
}

interface ScatterChartProps extends BaseChartProps {
  xDataKey: string
  yDataKey: string
  zDataKey?: string
}

export function ScatterChart({
  data,
  xDataKey,
  yDataKey,
  zDataKey,
  height = 300,
  className,
  showGrid = true,
  showTooltip = true,
  animate = true,
}: ScatterChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("w-full", className)}
    >
      <ResponsiveContainer width="100%" height={height}>
        <RechartsScatterChart margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />}
          <XAxis
            dataKey={xDataKey}
            type="number"
            tick={{ fontSize: 12, fill: "#64748b" }}
            tickLine={false}
            axisLine={{ stroke: "#e2e8f0" }}
          />
          <YAxis
            dataKey={yDataKey}
            type="number"
            tick={{ fontSize: 12, fill: "#64748b" }}
            tickLine={false}
            axisLine={false}
          />
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
              cursor={{ strokeDasharray: "3 3" }}
            />
          )}
          <Scatter
            data={data}
            fill={colors.primary}
            isAnimationActive={animate}
          >
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors.chart[index % colors.chart.length]}
              />
            ))}
          </Scatter>
        </RechartsScatterChart>
      </ResponsiveContainer>
    </motion.div>
  )
}

interface RadarChartProps extends BaseChartProps {
  dataKey: string | string[]
  axisKey?: string
}

export function RadarChart({
  data,
  dataKey,
  axisKey = "name",
  height = 300,
  className,
  showTooltip = true,
  showLegend = false,
  animate = true,
}: RadarChartProps) {
  const keys = Array.isArray(dataKey) ? dataKey : [dataKey]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={cn("w-full", className)}
    >
      <ResponsiveContainer width="100%" height={height}>
        <RechartsRadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#e2e8f0" />
          <PolarAngleAxis dataKey={axisKey} tick={{ fontSize: 12, fill: "#64748b" }} />
          <PolarRadiusAxis tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} />
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
            />
          )}
          {showLegend && <Legend />}
          {keys.map((key, index) => (
            <Radar
              key={key}
              dataKey={key}
              stroke={colors.chart[index % colors.chart.length]}
              fill={colors.chart[index % colors.chart.length]}
              fillOpacity={0.3}
              isAnimationActive={animate}
            />
          ))}
        </RechartsRadarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}

interface FunnelChartProps extends BaseChartProps {
  dataKey: string
  nameKey?: string
}

export function FunnelChart({
  data,
  dataKey,
  nameKey = "name",
  height = 300,
  className,
  showTooltip = true,
  animate = true,
}: FunnelChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("w-full", className)}
    >
      <ResponsiveContainer width="100%" height={height}>
        <RechartsFunnelChart>
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
              formatter={(value) => [formatNumber(Number(value)), ""]}
            />
          )}
          <Funnel
            dataKey={dataKey}
            data={data}
            isAnimationActive={animate}
            animationDuration={1000}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={colors.chart[index % colors.chart.length]} />
            ))}
            <LabelList position="right" fill="#64748b" stroke="none" dataKey={nameKey} />
          </Funnel>
        </RechartsFunnelChart>
      </ResponsiveContainer>
    </motion.div>
  )
}

interface RadialBarChartProps extends BaseChartProps {
  dataKey: string
  maxValue?: number
}

export function GaugeChart({
  data,
  dataKey,
  height = 200,
  className,
  animate = true,
  maxValue = 100,
}: RadialBarChartProps) {
  const value = data[0]?.[dataKey] as number || 0
  const percentage = (value / maxValue) * 100

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={cn("w-full relative", className)}
    >
      <ResponsiveContainer width="100%" height={height}>
        <RechartsRadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="60%"
          outerRadius="100%"
          barSize={20}
          data={[{ value: percentage, fill: colors.primary }]}
          startAngle={180}
          endAngle={0}
        >
          <RadialBar
            background={{ fill: "#e2e8f0" }}
            dataKey="value"
            isAnimationActive={animate}
            animationDuration={1000}
            cornerRadius={10}
          />
        </RechartsRadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-3xl font-bold text-slate-900 dark:text-white">
          {formatNumber(value)}
        </span>
      </div>
    </motion.div>
  )
}

interface TreemapChartProps extends BaseChartProps {
  dataKey: string
  nameKey?: string
}

export function TreemapChart({
  data,
  dataKey,
  height = 300,
  className,
  showTooltip = true,
  animate = true,
}: TreemapChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("w-full", className)}
    >
      <ResponsiveContainer width="100%" height={height}>
        <RechartsTreemap
          data={data}
          dataKey={dataKey}
          aspectRatio={4 / 3}
          stroke="#fff"
          isAnimationActive={animate}
          animationDuration={1000}
        >
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
              formatter={(value) => [formatNumber(Number(value)), ""]}
            />
          )}
        </RechartsTreemap>
      </ResponsiveContainer>
    </motion.div>
  )
}

interface SparklineProps {
  data: number[]
  width?: number
  height?: number
  color?: string
  fill?: boolean
}

export function Sparkline({
  data,
  width = 100,
  height = 30,
  color = colors.primary,
  fill = true,
}: SparklineProps) {
  const chartData = data.map((value, index) => ({ index, value }))

  return (
    <ResponsiveContainer width={width} height={height}>
      <RechartsAreaChart data={chartData} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
        <defs>
          <linearGradient id="sparkline-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          fill={fill ? "url(#sparkline-gradient)" : "none"}
          strokeWidth={1.5}
          isAnimationActive={false}
        />
      </RechartsAreaChart>
    </ResponsiveContainer>
  )
}

interface ComposedChartProps extends BaseChartProps {
  lines?: string[]
  bars?: string[]
  areas?: string[]
  xAxisKey?: string
}

export function ComposedChart({
  data,
  lines = [],
  bars = [],
  areas = [],
  xAxisKey = "name",
  height = 300,
  className,
  showGrid = true,
  showTooltip = true,
  showLegend = true,
  animate = true,
}: ComposedChartProps) {
  let colorIndex = 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("w-full", className)}
    >
      <ResponsiveContainer width="100%" height={height}>
        <RechartsComposedChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />}
          <XAxis
            dataKey={xAxisKey}
            tick={{ fontSize: 12, fill: "#64748b" }}
            tickLine={false}
            axisLine={{ stroke: "#e2e8f0" }}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "#64748b" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => formatNumber(value, { compact: true })}
          />
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
              formatter={(value) => [formatNumber(Number(value)), ""]}
            />
          )}
          {showLegend && <Legend />}
          {areas.map((key) => {
            const color = colors.chart[colorIndex++ % colors.chart.length]
            return (
              <Area
                key={key}
                type="monotone"
                dataKey={key}
                fill={color}
                fillOpacity={0.3}
                stroke={color}
                isAnimationActive={animate}
              />
            )
          })}
          {bars.map((key) => (
            <Bar
              key={key}
              dataKey={key}
              fill={colors.chart[colorIndex++ % colors.chart.length]}
              radius={[4, 4, 0, 0]}
              isAnimationActive={animate}
            />
          ))}
          {lines.map((key) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={colors.chart[colorIndex++ % colors.chart.length]}
              strokeWidth={2}
              dot={false}
              isAnimationActive={animate}
            />
          ))}
        </RechartsComposedChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
