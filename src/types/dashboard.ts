export interface DataPoint {
  name: string
  value: number
  [key: string]: string | number | boolean | null
}

export interface TimeSeriesData {
  timestamp: string | Date
  value: number
  category?: string
  [key: string]: string | number | boolean | Date | null | undefined
}

export interface ChartConfig {
  id: string
  type: ChartType
  title: string
  description?: string
  dataKey: string
  xAxisKey?: string
  yAxisKey?: string
  colors?: string[]
  showGrid?: boolean
  showLegend?: boolean
  showTooltip?: boolean
  animate?: boolean
  stacked?: boolean
  fill?: boolean
}

export type ChartType =
  | 'line'
  | 'area'
  | 'bar'
  | 'pie'
  | 'donut'
  | 'scatter'
  | 'radar'
  | 'funnel'
  | 'gauge'
  | 'heatmap'
  | 'treemap'
  | 'sankey'
  | 'composed'
  | 'radialBar'
  | 'sparkline'

export interface Widget {
  id: string
  type: WidgetType
  title: string
  x: number
  y: number
  width: number
  height: number
  config: WidgetConfig
}

export type WidgetType =
  | 'chart'
  | 'metric'
  | 'table'
  | 'text'
  | 'image'
  | 'iframe'
  | 'ai-insight'

export interface WidgetConfig {
  chartType?: ChartType
  dataSource?: string
  query?: string
  refreshInterval?: number
  colors?: string[]
  [key: string]: unknown
}

export interface Dashboard {
  id: string
  name: string
  description?: string
  slug: string
  widgets: Widget[]
  layout: DashboardLayout
  theme?: DashboardTheme
  createdAt: Date
  updatedAt: Date
  createdBy: string
  isPublic: boolean
  refreshInterval?: number
}

export interface DashboardLayout {
  columns: number
  rowHeight: number
  gap: number
}

export interface DashboardTheme {
  primaryColor: string
  backgroundColor: string
  textColor: string
  borderRadius: string
}

export interface Metric {
  id: string
  name: string
  value: number
  previousValue?: number
  change?: number
  changeType?: 'increase' | 'decrease' | 'neutral'
  unit?: string
  format?: 'number' | 'currency' | 'percentage'
  icon?: string
  color?: string
  sparklineData?: number[]
}

export interface DataSource {
  id: string
  name: string
  type: DataSourceType
  connectionString?: string
  config: Record<string, unknown>
  status: 'connected' | 'disconnected' | 'error'
  lastSync?: Date
}

export type DataSourceType =
  | 'postgresql'
  | 'mysql'
  | 'mongodb'
  | 'rest-api'
  | 'csv'
  | 'json'
  | 'bigquery'
  | 'snowflake'

export interface Query {
  id: string
  name: string
  sql: string
  dataSourceId: string
  parameters?: QueryParameter[]
  cache?: {
    enabled: boolean
    ttl: number
  }
}

export interface QueryParameter {
  name: string
  type: 'string' | 'number' | 'date' | 'boolean'
  defaultValue?: unknown
  required?: boolean
}

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'admin' | 'editor' | 'viewer'
  teams?: string[]
}

export interface Team {
  id: string
  name: string
  members: User[]
  dashboards: string[]
}

export interface Alert {
  id: string
  name: string
  condition: AlertCondition
  channels: AlertChannel[]
  enabled: boolean
  lastTriggered?: Date
}

export interface AlertCondition {
  metric: string
  operator: '>' | '<' | '>=' | '<=' | '==' | '!='
  threshold: number
  duration?: number
}

export interface AlertChannel {
  type: 'email' | 'slack' | 'webhook' | 'sms'
  config: Record<string, string>
}

export interface AIInsight {
  id: string
  type: 'anomaly' | 'trend' | 'forecast' | 'correlation' | 'summary'
  title: string
  description: string
  confidence: number
  relatedMetrics: string[]
  generatedAt: Date
}

export interface ExportOptions {
  format: 'png' | 'pdf' | 'csv' | 'json'
  includeRawData?: boolean
  quality?: 'low' | 'medium' | 'high'
  orientation?: 'portrait' | 'landscape'
}
