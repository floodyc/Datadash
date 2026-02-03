"use client"

import React, { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input, SearchInput } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn, formatNumber, formatDate } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  ChevronLeft,
  ChevronRight,
  Filter,
  Download,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

interface Column<T> {
  key: keyof T | string
  header: string
  width?: string
  sortable?: boolean
  render?: (value: unknown, row: T) => React.ReactNode
}

interface DataTableProps<T extends Record<string, unknown>> {
  data: T[]
  columns: Column<T>[]
  title?: string
  description?: string
  searchable?: boolean
  searchKey?: keyof T
  pageSize?: number
  className?: string
}

export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  title,
  description,
  searchable = true,
  searchKey,
  pageSize = 10,
  className,
}: DataTableProps<T>) {
  const [search, setSearch] = useState("")
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")
  const [currentPage, setCurrentPage] = useState(1)

  const filteredData = useMemo(() => {
    let result = [...data]

    // Search
    if (search && searchKey) {
      result = result.filter((row) =>
        String(row[searchKey]).toLowerCase().includes(search.toLowerCase())
      )
    }

    // Sort
    if (sortKey) {
      result.sort((a, b) => {
        const aVal = a[sortKey as keyof T]
        const bVal = b[sortKey as keyof T]

        if (typeof aVal === "number" && typeof bVal === "number") {
          return sortDirection === "asc" ? aVal - bVal : bVal - aVal
        }

        const aStr = String(aVal)
        const bStr = String(bVal)
        return sortDirection === "asc"
          ? aStr.localeCompare(bStr)
          : bStr.localeCompare(aStr)
      })
    }

    return result
  }, [data, search, searchKey, sortKey, sortDirection])

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredData.slice(start, start + pageSize)
  }, [filteredData, currentPage, pageSize])

  const totalPages = Math.ceil(filteredData.length / pageSize)

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"))
    } else {
      setSortKey(key)
      setSortDirection("asc")
    }
  }

  const getSortIcon = (key: string) => {
    if (sortKey !== key) return <ChevronsUpDown className="h-4 w-4 text-slate-400" />
    return sortDirection === "asc" ? (
      <ChevronUp className="h-4 w-4 text-indigo-600" />
    ) : (
      <ChevronDown className="h-4 w-4 text-indigo-600" />
    )
  }

  return (
    <Card variant="glass" className={className}>
      {(title || description || searchable) && (
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              {title && <CardTitle>{title}</CardTitle>}
              {description && <CardDescription>{description}</CardDescription>}
            </div>
            <div className="flex items-center gap-2">
              {searchable && searchKey && (
                <SearchInput
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onClear={() => setSearch("")}
                  className="w-64"
                />
              )}
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
      )}
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                {columns.map((column) => (
                  <th
                    key={String(column.key)}
                    className={cn(
                      "px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400",
                      column.sortable && "cursor-pointer select-none hover:text-slate-700 dark:hover:text-slate-200"
                    )}
                    style={{ width: column.width }}
                    onClick={() => column.sortable && handleSort(String(column.key))}
                  >
                    <div className="flex items-center gap-1">
                      {column.header}
                      {column.sortable && getSortIcon(String(column.key))}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              <AnimatePresence mode="popLayout">
                {paginatedData.map((row, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.02 }}
                    className="group transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    {columns.map((column) => (
                      <td
                        key={String(column.key)}
                        className="whitespace-nowrap px-6 py-4 text-sm text-slate-900 dark:text-slate-100"
                      >
                        {column.render
                          ? column.render(row[column.key as keyof T], row)
                          : String(row[column.key as keyof T] ?? "")}
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-slate-200 px-6 py-3 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing {(currentPage - 1) * pageSize + 1} to{" "}
            {Math.min(currentPage * pageSize, filteredData.length)} of{" "}
            {filteredData.length} results
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => p - 1)}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum: number
              if (totalPages <= 5) {
                pageNum = i + 1
              } else if (currentPage <= 3) {
                pageNum = i + 1
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i
              } else {
                pageNum = currentPage - 2 + i
              }

              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(pageNum)}
                  className="w-8"
                >
                  {pageNum}
                </Button>
              )
            })}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => p + 1)}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Demo transaction data
export const demoTransactions = [
  { id: "TXN001", customer: "Alice Johnson", amount: 1250, status: "completed", date: "2024-01-15", change: 12.5 },
  { id: "TXN002", customer: "Bob Smith", amount: 890, status: "pending", date: "2024-01-15", change: -5.2 },
  { id: "TXN003", customer: "Carol Davis", amount: 2340, status: "completed", date: "2024-01-14", change: 23.1 },
  { id: "TXN004", customer: "David Wilson", amount: 567, status: "failed", date: "2024-01-14", change: -8.7 },
  { id: "TXN005", customer: "Eva Martinez", amount: 1890, status: "completed", date: "2024-01-13", change: 15.4 },
  { id: "TXN006", customer: "Frank Brown", amount: 3200, status: "completed", date: "2024-01-13", change: 28.9 },
  { id: "TXN007", customer: "Grace Lee", amount: 445, status: "pending", date: "2024-01-12", change: -2.1 },
  { id: "TXN008", customer: "Henry Taylor", amount: 1567, status: "completed", date: "2024-01-12", change: 18.3 },
  { id: "TXN009", customer: "Ivy Chen", amount: 2890, status: "completed", date: "2024-01-11", change: 31.2 },
  { id: "TXN010", customer: "Jack Robinson", amount: 789, status: "refunded", date: "2024-01-11", change: -12.4 },
]

export const transactionColumns = [
  {
    key: "id",
    header: "Transaction ID",
    sortable: true,
  },
  {
    key: "customer",
    header: "Customer",
    sortable: true,
  },
  {
    key: "amount",
    header: "Amount",
    sortable: true,
    render: (value: unknown) => (
      <span className="font-medium">{formatNumber(value as number, { currency: "USD" })}</span>
    ),
  },
  {
    key: "change",
    header: "Change",
    sortable: true,
    render: (value: unknown) => {
      const change = value as number
      const isPositive = change >= 0
      return (
        <div className={cn("flex items-center gap-1", isPositive ? "text-emerald-600" : "text-red-600")}>
          {isPositive ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
          <span>{isPositive ? "+" : ""}{change.toFixed(1)}%</span>
        </div>
      )
    },
  },
  {
    key: "status",
    header: "Status",
    sortable: true,
    render: (value: unknown) => {
      const status = value as string
      const variants: Record<string, "success" | "warning" | "destructive" | "secondary"> = {
        completed: "success",
        pending: "warning",
        failed: "destructive",
        refunded: "secondary",
      }
      return <Badge variant={variants[status]}>{status}</Badge>
    },
  },
  {
    key: "date",
    header: "Date",
    sortable: true,
    render: (value: unknown) => formatDate(value as string),
  },
]
