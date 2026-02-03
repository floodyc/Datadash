import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Dashboard, Widget, Metric, DataSource, AIInsight } from '@/types/dashboard'
import { generateId } from '@/lib/utils'

interface DashboardState {
  // Current dashboard
  currentDashboard: Dashboard | null
  dashboards: Dashboard[]

  // Widgets
  widgets: Widget[]
  selectedWidgetId: string | null

  // Metrics
  metrics: Metric[]

  // Data sources
  dataSources: DataSource[]

  // AI Insights
  insights: AIInsight[]

  // UI State
  isEditing: boolean
  isSidebarOpen: boolean
  activeTab: string

  // Real-time
  isLive: boolean
  lastUpdate: Date | null

  // Actions
  setCurrentDashboard: (dashboard: Dashboard | null) => void
  addDashboard: (dashboard: Omit<Dashboard, 'id' | 'createdAt' | 'updatedAt'>) => Dashboard
  updateDashboard: (id: string, updates: Partial<Dashboard>) => void
  deleteDashboard: (id: string) => void

  addWidget: (widget: Omit<Widget, 'id'>) => Widget
  updateWidget: (id: string, updates: Partial<Widget>) => void
  deleteWidget: (id: string) => void
  selectWidget: (id: string | null) => void
  moveWidget: (id: string, x: number, y: number) => void
  resizeWidget: (id: string, width: number, height: number) => void

  setMetrics: (metrics: Metric[]) => void
  updateMetric: (id: string, updates: Partial<Metric>) => void

  addDataSource: (dataSource: Omit<DataSource, 'id'>) => DataSource
  updateDataSource: (id: string, updates: Partial<DataSource>) => void
  deleteDataSource: (id: string) => void

  addInsight: (insight: Omit<AIInsight, 'id' | 'generatedAt'>) => void
  clearInsights: () => void

  setIsEditing: (isEditing: boolean) => void
  toggleSidebar: () => void
  setActiveTab: (tab: string) => void
  toggleLive: () => void
  setLastUpdate: (date: Date) => void
}

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentDashboard: null,
      dashboards: [],
      widgets: [],
      selectedWidgetId: null,
      metrics: [],
      dataSources: [],
      insights: [],
      isEditing: false,
      isSidebarOpen: true,
      activeTab: 'overview',
      isLive: true,
      lastUpdate: null,

      // Dashboard actions
      setCurrentDashboard: (dashboard) => set({ currentDashboard: dashboard }),

      addDashboard: (dashboardData) => {
        const dashboard: Dashboard = {
          ...dashboardData,
          id: generateId(),
          createdAt: new Date(),
          updatedAt: new Date(),
        }
        set((state) => ({
          dashboards: [...state.dashboards, dashboard],
          currentDashboard: dashboard
        }))
        return dashboard
      },

      updateDashboard: (id, updates) => {
        set((state) => ({
          dashboards: state.dashboards.map((d) =>
            d.id === id ? { ...d, ...updates, updatedAt: new Date() } : d
          ),
          currentDashboard: state.currentDashboard?.id === id
            ? { ...state.currentDashboard, ...updates, updatedAt: new Date() }
            : state.currentDashboard
        }))
      },

      deleteDashboard: (id) => {
        set((state) => ({
          dashboards: state.dashboards.filter((d) => d.id !== id),
          currentDashboard: state.currentDashboard?.id === id ? null : state.currentDashboard
        }))
      },

      // Widget actions
      addWidget: (widgetData) => {
        const widget: Widget = {
          ...widgetData,
          id: generateId(),
        }
        set((state) => ({ widgets: [...state.widgets, widget] }))
        return widget
      },

      updateWidget: (id, updates) => {
        set((state) => ({
          widgets: state.widgets.map((w) =>
            w.id === id ? { ...w, ...updates } : w
          ),
        }))
      },

      deleteWidget: (id) => {
        set((state) => ({
          widgets: state.widgets.filter((w) => w.id !== id),
          selectedWidgetId: state.selectedWidgetId === id ? null : state.selectedWidgetId
        }))
      },

      selectWidget: (id) => set({ selectedWidgetId: id }),

      moveWidget: (id, x, y) => {
        set((state) => ({
          widgets: state.widgets.map((w) =>
            w.id === id ? { ...w, x, y } : w
          ),
        }))
      },

      resizeWidget: (id, width, height) => {
        set((state) => ({
          widgets: state.widgets.map((w) =>
            w.id === id ? { ...w, width, height } : w
          ),
        }))
      },

      // Metric actions
      setMetrics: (metrics) => set({ metrics }),

      updateMetric: (id, updates) => {
        set((state) => ({
          metrics: state.metrics.map((m) =>
            m.id === id ? { ...m, ...updates } : m
          ),
        }))
      },

      // Data source actions
      addDataSource: (dataSourceData) => {
        const dataSource: DataSource = {
          ...dataSourceData,
          id: generateId(),
        }
        set((state) => ({ dataSources: [...state.dataSources, dataSource] }))
        return dataSource
      },

      updateDataSource: (id, updates) => {
        set((state) => ({
          dataSources: state.dataSources.map((ds) =>
            ds.id === id ? { ...ds, ...updates } : ds
          ),
        }))
      },

      deleteDataSource: (id) => {
        set((state) => ({
          dataSources: state.dataSources.filter((ds) => ds.id !== id),
        }))
      },

      // Insight actions
      addInsight: (insightData) => {
        const insight: AIInsight = {
          ...insightData,
          id: generateId(),
          generatedAt: new Date(),
        }
        set((state) => ({ insights: [insight, ...state.insights].slice(0, 10) }))
      },

      clearInsights: () => set({ insights: [] }),

      // UI actions
      setIsEditing: (isEditing) => set({ isEditing }),
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setActiveTab: (tab) => set({ activeTab: tab }),
      toggleLive: () => set((state) => ({ isLive: !state.isLive })),
      setLastUpdate: (date) => set({ lastUpdate: date }),
    }),
    {
      name: 'datadash-storage',
      partialize: (state) => ({
        dashboards: state.dashboards,
        dataSources: state.dataSources,
        isSidebarOpen: state.isSidebarOpen,
      }),
    }
  )
)
