"use client"

import React from "react"
import { useDashboardStore } from "@/stores/dashboard-store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/lib/utils"
import {
  Bell,
  Settings,
  ChevronDown,
  RefreshCw,
  Download,
  Share2,
  Edit3,
  Eye,
  MoreHorizontal,
  Sparkles,
  Clock,
  Wifi,
  WifiOff,
} from "lucide-react"
import * as DropdownMenu from "@radix-ui/react-dropdown-menu"
import * as Avatar from "@radix-ui/react-avatar"
import { motion } from "framer-motion"

interface HeaderProps {
  title?: string
  description?: string
  showActions?: boolean
}

export function Header({
  title = "Dashboard",
  description,
  showActions = true,
}: HeaderProps) {
  const { isEditing, setIsEditing, isLive, toggleLive, lastUpdate } = useDashboardStore()

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-6 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
      {/* Left side - Title */}
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
            {title}
          </h1>
          {description && (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {description}
            </p>
          )}
        </div>

        {/* Live indicator */}
        <div className="flex items-center gap-2">
          <Button
            variant={isLive ? "default" : "outline"}
            size="sm"
            onClick={toggleLive}
            className="gap-2"
          >
            {isLive ? (
              <>
                <Wifi className="h-4 w-4" />
                <Badge variant="live" className="h-5 px-1.5 text-[10px]">
                  LIVE
                </Badge>
              </>
            ) : (
              <>
                <WifiOff className="h-4 w-4" />
                Paused
              </>
            )}
          </Button>
          {lastUpdate && (
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Clock className="h-3 w-3" />
              {formatDate(lastUpdate, "relative")}
            </span>
          )}
        </div>
      </div>

      {/* Right side - Actions */}
      {showActions && (
        <div className="flex items-center gap-3">
          {/* AI Insights Button */}
          <Button variant="outline" size="sm" className="gap-2">
            <Sparkles className="h-4 w-4 text-indigo-500" />
            AI Insights
          </Button>

          {/* Edit/View Toggle */}
          <div className="flex rounded-lg border border-slate-200 p-0.5 dark:border-slate-700">
            <Button
              variant={!isEditing ? "default" : "ghost"}
              size="sm"
              onClick={() => setIsEditing(false)}
              className="gap-2"
            >
              <Eye className="h-4 w-4" />
              View
            </Button>
            <Button
              variant={isEditing ? "default" : "ghost"}
              size="sm"
              onClick={() => setIsEditing(true)}
              className="gap-2"
            >
              <Edit3 className="h-4 w-4" />
              Edit
            </Button>
          </div>

          {/* Refresh */}
          <Button variant="outline" size="icon">
            <RefreshCw className="h-4 w-4" />
          </Button>

          {/* Share */}
          <Button variant="outline" size="icon">
            <Share2 className="h-4 w-4" />
          </Button>

          {/* Export */}
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Export
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                className="z-50 min-w-[160px] rounded-lg border border-slate-200 bg-white p-1 shadow-lg dark:border-slate-700 dark:bg-slate-900"
                sideOffset={5}
              >
                <DropdownMenu.Item className="flex cursor-pointer items-center rounded-md px-3 py-2 text-sm text-slate-700 outline-none hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                  Export as PNG
                </DropdownMenu.Item>
                <DropdownMenu.Item className="flex cursor-pointer items-center rounded-md px-3 py-2 text-sm text-slate-700 outline-none hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                  Export as PDF
                </DropdownMenu.Item>
                <DropdownMenu.Item className="flex cursor-pointer items-center rounded-md px-3 py-2 text-sm text-slate-700 outline-none hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                  Export as CSV
                </DropdownMenu.Item>
                <DropdownMenu.Separator className="my-1 h-px bg-slate-200 dark:bg-slate-700" />
                <DropdownMenu.Item className="flex cursor-pointer items-center rounded-md px-3 py-2 text-sm text-slate-700 outline-none hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                  Get Embed Code
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>

          {/* Notifications */}
          <Button variant="outline" size="icon" className="relative">
            <Bell className="h-4 w-4" />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-medium text-white">
              3
            </span>
          </Button>

          {/* User Menu */}
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button className="flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800">
                <Avatar.Root className="h-8 w-8 overflow-hidden rounded-full">
                  <Avatar.Image
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=premium"
                    alt="User"
                    className="h-full w-full object-cover"
                  />
                  <Avatar.Fallback className="flex h-full w-full items-center justify-center bg-indigo-100 text-sm font-medium text-indigo-600">
                    JD
                  </Avatar.Fallback>
                </Avatar.Root>
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                className="z-50 min-w-[200px] rounded-lg border border-slate-200 bg-white p-1 shadow-lg dark:border-slate-700 dark:bg-slate-900"
                sideOffset={5}
                align="end"
              >
                <div className="px-3 py-2">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    John Doe
                  </p>
                  <p className="text-xs text-slate-500">john@company.com</p>
                </div>
                <DropdownMenu.Separator className="my-1 h-px bg-slate-200 dark:bg-slate-700" />
                <DropdownMenu.Item className="flex cursor-pointer items-center rounded-md px-3 py-2 text-sm text-slate-700 outline-none hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenu.Item>
                <DropdownMenu.Item className="flex cursor-pointer items-center rounded-md px-3 py-2 text-sm text-slate-700 outline-none hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                  Billing
                </DropdownMenu.Item>
                <DropdownMenu.Item className="flex cursor-pointer items-center rounded-md px-3 py-2 text-sm text-slate-700 outline-none hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                  Help & Support
                </DropdownMenu.Item>
                <DropdownMenu.Separator className="my-1 h-px bg-slate-200 dark:bg-slate-700" />
                <DropdownMenu.Item className="flex cursor-pointer items-center rounded-md px-3 py-2 text-sm text-red-600 outline-none hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950">
                  Sign out
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      )}
    </header>
  )
}
