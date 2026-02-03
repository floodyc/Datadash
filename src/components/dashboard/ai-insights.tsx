"use client"

import React, { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"
import {
  Sparkles,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Lightbulb,
  ChevronRight,
  Send,
  Bot,
  User,
  Loader2,
  Brain,
  Target,
  Zap,
} from "lucide-react"

interface Insight {
  id: string
  type: "anomaly" | "trend" | "forecast" | "recommendation"
  title: string
  description: string
  confidence: number
  impact: "high" | "medium" | "low"
  metric?: string
  change?: number
}

const mockInsights: Insight[] = [
  {
    id: "1",
    type: "anomaly",
    title: "Unusual spike in page load times",
    description: "Page load times increased by 45% in the last hour, potentially affecting user experience.",
    confidence: 92,
    impact: "high",
    metric: "Performance",
  },
  {
    id: "2",
    type: "trend",
    title: "Revenue growth acceleration",
    description: "Revenue has been growing 3x faster than the previous quarter, driven by enterprise customers.",
    confidence: 88,
    impact: "high",
    metric: "Revenue",
    change: 34.5,
  },
  {
    id: "3",
    type: "forecast",
    title: "Projected user milestone",
    description: "Based on current growth rates, you'll reach 100K active users by March 15th.",
    confidence: 76,
    impact: "medium",
    metric: "Users",
  },
  {
    id: "4",
    type: "recommendation",
    title: "Optimize conversion funnel",
    description: "Reducing checkout steps from 4 to 2 could improve conversion rate by an estimated 12%.",
    confidence: 84,
    impact: "high",
    metric: "Conversion",
  },
]

const typeIcons = {
  anomaly: AlertTriangle,
  trend: TrendingUp,
  forecast: Brain,
  recommendation: Lightbulb,
}

const typeColors = {
  anomaly: "text-amber-500 bg-amber-100 dark:bg-amber-900/20",
  trend: "text-emerald-500 bg-emerald-100 dark:bg-emerald-900/20",
  forecast: "text-purple-500 bg-purple-100 dark:bg-purple-900/20",
  recommendation: "text-blue-500 bg-blue-100 dark:bg-blue-900/20",
}

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

export function AIInsights() {
  const [insights] = useState<Insight[]>(mockInsights)
  const [selectedInsight, setSelectedInsight] = useState<Insight | null>(null)

  return (
    <Card variant="glass" className="h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 p-2">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div>
              <CardTitle className="text-base">AI Insights</CardTitle>
              <CardDescription className="text-xs">Powered by machine learning</CardDescription>
            </div>
          </div>
          <Badge variant="premium" className="text-xs">
            <Zap className="mr-1 h-3 w-3" />
            Pro
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <AnimatePresence mode="popLayout">
          {insights.map((insight, index) => {
            const Icon = typeIcons[insight.type]
            return (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <button
                  onClick={() => setSelectedInsight(insight)}
                  className="w-full text-left"
                >
                  <div className="group rounded-lg border border-slate-200 bg-white p-3 transition-all duration-200 hover:border-indigo-200 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:hover:border-indigo-800">
                    <div className="flex items-start gap-3">
                      <div className={cn("rounded-lg p-2", typeColors[insight.type])}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-sm text-slate-900 dark:text-white truncate">
                            {insight.title}
                          </p>
                          <Badge
                            variant={
                              insight.impact === "high"
                                ? "destructive"
                                : insight.impact === "medium"
                                ? "warning"
                                : "secondary"
                            }
                            className="text-[10px] h-5"
                          >
                            {insight.impact}
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {insight.description}
                        </p>
                        <div className="flex items-center gap-3 mt-2">
                          {insight.metric && (
                            <span className="text-xs text-slate-400 flex items-center gap-1">
                              <Target className="h-3 w-3" />
                              {insight.metric}
                            </span>
                          )}
                          <span className="text-xs text-slate-400">
                            {insight.confidence}% confidence
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400 opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                  </div>
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}

export function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hi! I'm your AI analytics assistant. Ask me anything about your data, trends, or metrics. I can help you understand patterns, make predictions, and provide actionable insights.",
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "Based on my analysis of your data, I've identified a 23% increase in user engagement over the past week. This correlates strongly with your recent feature release.",
        "Looking at your conversion funnel, the biggest drop-off occurs at the pricing page (42% exit rate). Consider A/B testing different pricing presentations.",
        "Your revenue trend shows strong seasonality - Q4 typically sees 35% higher revenue. I recommend preparing your infrastructure for the expected traffic increase.",
        "I've detected an anomaly in your API response times. The p99 latency increased from 200ms to 850ms starting 3 hours ago. This might be affecting user experience.",
      ]

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responses[Math.floor(Math.random() * responses.length)],
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1500)
  }

  return (
    <Card variant="glass" className="flex h-[500px] flex-col">
      <CardHeader className="pb-3 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 p-2">
            <Bot className="h-4 w-4 text-white" />
          </div>
          <div>
            <CardTitle className="text-base">Ask AI</CardTitle>
            <CardDescription className="text-xs">Natural language data queries</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={cn(
                "flex gap-3",
                message.role === "user" && "flex-row-reverse"
              )}
            >
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                  message.role === "assistant"
                    ? "bg-gradient-to-br from-indigo-500 to-purple-500"
                    : "bg-slate-200 dark:bg-slate-700"
                )}
              >
                {message.role === "assistant" ? (
                  <Bot className="h-4 w-4 text-white" />
                ) : (
                  <User className="h-4 w-4 text-slate-600 dark:text-slate-300" />
                )}
              </div>
              <div
                className={cn(
                  "rounded-2xl px-4 py-2 max-w-[80%]",
                  message.role === "assistant"
                    ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white"
                    : "bg-indigo-600 text-white"
                )}
              >
                <p className="text-sm">{message.content}</p>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div className="rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-800">
                <Loader2 className="h-4 w-4 animate-spin text-indigo-500" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
      <div className="border-t border-slate-200 p-4 dark:border-slate-700">
        <div className="flex gap-2">
          <Input
            placeholder="Ask about your data..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1"
          />
          <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {["What's driving revenue?", "Show anomalies", "Forecast next month"].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setInput(suggestion)}
              className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600 transition-colors hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:text-slate-400 dark:hover:border-indigo-700 dark:hover:bg-indigo-950"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </Card>
  )
}
