"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Zap,
  BarChart3,
  Sparkles,
  Shield,
  Globe,
  Clock,
  Users,
  ArrowRight,
  Check,
  Star,
  ChevronRight,
  Play,
  Github,
  Twitter,
  Linkedin,
  Database,
  Layers,
  RefreshCw,
  Code2,
} from "lucide-react"

const features = [
  {
    icon: BarChart3,
    title: "15+ Chart Types",
    description: "Line, bar, area, pie, radar, funnel, heatmap, scatter, gauge, and more premium visualizations.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Insights",
    description: "Natural language queries, anomaly detection, and predictive analytics powered by machine learning.",
  },
  {
    icon: RefreshCw,
    title: "Real-Time Streaming",
    description: "WebSocket-powered live data updates with sub-second latency for mission-critical dashboards.",
  },
  {
    icon: Database,
    title: "10+ Data Connectors",
    description: "PostgreSQL, MySQL, MongoDB, REST APIs, CSV, BigQuery, Snowflake, and more out of the box.",
  },
  {
    icon: Layers,
    title: "Drag & Drop Builder",
    description: "Create stunning dashboards in minutes with our intuitive widget-based dashboard builder.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 compliant, SSO/SAML, row-level security, and audit logs for enterprise deployments.",
  },
  {
    icon: Code2,
    title: "Embeddable Analytics",
    description: "White-label dashboards with full API access. Build analytics into your own products.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Real-time collaboration, comments, @mentions, and shared workspaces for your entire team.",
  },
]

const pricingTiers = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "Perfect for individuals and small projects",
    features: [
      "3 dashboards",
      "5 data sources",
      "Basic charts",
      "7-day data retention",
      "Community support",
    ],
    cta: "Get Started Free",
    popular: false,
  },
  {
    name: "Professional",
    price: "$79",
    period: "/month",
    description: "For growing teams and businesses",
    features: [
      "Unlimited dashboards",
      "20 data sources",
      "All chart types",
      "AI insights (100 queries/mo)",
      "Real-time streaming",
      "90-day data retention",
      "Email support",
      "Custom branding",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$299",
    period: "/month",
    description: "For large organizations with advanced needs",
    features: [
      "Everything in Professional",
      "Unlimited data sources",
      "Unlimited AI queries",
      "SSO/SAML",
      "Row-level security",
      "Audit logs",
      "Dedicated support",
      "Custom integrations",
      "SLA guarantee",
      "On-premise option",
    ],
    cta: "Contact Sales",
    popular: false,
  },
]

const testimonials = [
  {
    quote: "DataDash transformed how we understand our business. The AI insights have uncovered patterns we never knew existed.",
    author: "Sarah Chen",
    role: "VP of Analytics, TechCorp",
    avatar: "SC",
  },
  {
    quote: "The real-time capabilities are game-changing. We went from weekly reports to instant decision-making.",
    author: "Michael Rodriguez",
    role: "CTO, StartupXYZ",
    avatar: "MR",
  },
  {
    quote: "Finally, a dashboard tool that's both powerful enough for analysts and intuitive enough for executives.",
    author: "Emily Watson",
    role: "Data Lead, Enterprise Inc",
    avatar: "EW",
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen gradient-mesh">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-slate-200/50 bg-white/80 backdrop-blur-xl dark:border-slate-800/50 dark:bg-slate-950/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/25">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gradient">DataDash</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link href="#features" className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
              Features
            </Link>
            <Link href="#pricing" className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
              Pricing
            </Link>
            <Link href="#testimonials" className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
              Testimonials
            </Link>
            <Link href="/docs" className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
              Docs
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
            <Button variant="premium" size="sm" asChild>
              <Link href="/dashboard">
                Try Free <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="premium" className="mb-4">
                <Sparkles className="mr-1 h-3 w-3" />
                Introducing AI-Powered Analytics
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mx-auto max-w-4xl text-5xl font-bold tracking-tight text-slate-900 sm:text-7xl dark:text-white"
            >
              The{" "}
              <span className="text-gradient">data dashboard</span>
              {" "}your business deserves
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400"
            >
              Transform raw data into actionable insights with AI-powered analytics,
              real-time streaming, and beautiful visualizations. Built for teams that
              make data-driven decisions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex items-center justify-center gap-4"
            >
              <Button variant="premium" size="xl" asChild>
                <Link href="/dashboard">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" className="gap-2">
                <Play className="h-4 w-4" />
                Watch Demo
              </Button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-4 text-sm text-slate-500"
            >
              No credit card required - 14-day free trial - Cancel anytime
            </motion.p>
          </div>

          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative mt-16"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent dark:from-slate-950 z-10 pointer-events-none" />
            <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-indigo-500/10 dark:border-slate-800 dark:bg-slate-900">
              <div className="rounded-xl bg-slate-100 dark:bg-slate-800 aspect-[16/9] flex items-center justify-center overflow-hidden">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <div className="h-3 w-3 rounded-full bg-red-500" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500" />
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                  </div>
                  <Zap className="h-16 w-16 text-indigo-500 mx-auto mb-4" />
                  <p className="text-slate-600 dark:text-slate-400">
                    Interactive Dashboard Preview
                  </p>
                  <Button variant="default" size="sm" className="mt-4" asChild>
                    <Link href="/dashboard">
                      View Live Demo <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Logos Section */}
      <section className="border-y border-slate-200 bg-white/50 py-12 dark:border-slate-800 dark:bg-slate-950/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-slate-500 dark:text-slate-400">
            Trusted by data teams at leading companies
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-60 grayscale">
            {["Vercel", "Stripe", "Linear", "Notion", "Figma", "GitHub"].map((company) => (
              <span key={company} className="text-xl font-bold text-slate-400">
                {company}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">Features</Badge>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
              Everything you need to master your data
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Powerful features that help you understand, visualize, and act on your data
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover variant="glass" className="h-full">
                  <CardContent className="p-6">
                    <div className="mb-4 inline-flex rounded-xl bg-indigo-100 p-3 dark:bg-indigo-900/20">
                      <feature.icon className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">Pricing</Badge>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Choose the plan that works best for your team
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  variant={tier.popular ? "gradient" : "glass"}
                  className={`relative h-full ${tier.popular ? "border-indigo-500 shadow-xl shadow-indigo-500/20" : ""}`}
                >
                  {tier.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <Badge variant="premium">Most Popular</Badge>
                    </div>
                  )}
                  <CardContent className="p-8">
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                      {tier.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                      {tier.description}
                    </p>
                    <div className="mt-6">
                      <span className="text-5xl font-bold text-slate-900 dark:text-white">
                        {tier.price}
                      </span>
                      <span className="text-slate-600 dark:text-slate-400">
                        {tier.period}
                      </span>
                    </div>
                    <ul className="mt-8 space-y-3">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-sm">
                          <Check className="h-5 w-5 text-emerald-500" />
                          <span className="text-slate-600 dark:text-slate-400">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant={tier.popular ? "premium" : "outline"}
                      className="mt-8 w-full"
                    >
                      {tier.cta}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">Testimonials</Badge>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
              Loved by data teams worldwide
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card variant="glass" className="h-full">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 italic">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <div className="mt-6 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-medium text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">
                          {testimonial.author}
                        </p>
                        <p className="text-sm text-slate-500">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-8 py-16 text-center shadow-2xl shadow-indigo-500/25 sm:px-16">
            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-white sm:text-5xl">
                Ready to transform your data?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-indigo-100">
                Join thousands of teams using DataDash to make better decisions, faster.
              </p>
              <div className="mt-10 flex items-center justify-center gap-4">
                <Button size="xl" className="bg-white text-indigo-600 hover:bg-indigo-50" asChild>
                  <Link href="/dashboard">
                    Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="xl" variant="outline" className="border-white text-white hover:bg-white/10">
                  Schedule Demo
                </Button>
              </div>
            </div>
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-1/2 -left-1/4 h-full w-full rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-1/2 -right-1/4 h-full w-full rounded-full bg-white/10 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gradient">DataDash</span>
              </Link>
              <p className="mt-4 text-sm text-slate-500">
                The modern data dashboard for teams that make data-driven decisions.
              </p>
              <div className="mt-4 flex gap-4">
                <a href="#" className="text-slate-400 hover:text-slate-600">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-slate-600">
                  <Github className="h-5 w-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-slate-600">
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white">Product</h4>
              <ul className="mt-4 space-y-2">
                {["Features", "Pricing", "Integrations", "Changelog", "Roadmap"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white">Resources</h4>
              <ul className="mt-4 space-y-2">
                {["Documentation", "API Reference", "Guides", "Blog", "Community"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white">Company</h4>
              <ul className="mt-4 space-y-2">
                {["About", "Careers", "Contact", "Privacy", "Terms"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-slate-200 pt-8 text-center dark:border-slate-800">
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} DataDash. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
