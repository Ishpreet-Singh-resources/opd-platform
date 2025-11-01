"use client"

import { useState } from "react"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const consultationTimeData = [
  { time: "9 AM", avgTime: 12, target: 15, volume: 22 },
  { time: "10 AM", avgTime: 14, target: 15, volume: 38 },
  { time: "11 AM", avgTime: 16, target: 15, volume: 52 },
  { time: "12 PM", avgTime: 18, target: 15, volume: 62 },
  { time: "1 PM", avgTime: 17, target: 15, volume: 48 },
  { time: "2 PM", avgTime: 15, target: 15, volume: 35 },
  { time: "3 PM", avgTime: 13, target: 15, volume: 24 },
]

const weeklyTrendData = [
  { day: "Mon", patients: 145, satisfaction: 85, avgWait: 18 },
  { day: "Tue", patients: 152, satisfaction: 82, avgWait: 22 },
  { day: "Wed", patients: 138, satisfaction: 88, avgWait: 15 },
  { day: "Thu", patients: 165, satisfaction: 80, avgWait: 28 },
  { day: "Fri", patients: 178, satisfaction: 78, avgWait: 32 },
  { day: "Sat", patients: 142, satisfaction: 89, avgWait: 14 },
]

const peakHourHeatmap = [
  { doctor: "Dr. Sharma", "9 AM": 4, "10 AM": 7, "11 AM": 9, "12 PM": 8, "1 PM": 6, "2 PM": 5, "3 PM": 3 },
  { doctor: "Dr. Patel", "9 AM": 6, "10 AM": 9, "11 AM": 11, "12 PM": 12, "1 PM": 10, "2 PM": 8, "3 PM": 5 },
  { doctor: "Dr. Kumar", "9 AM": 3, "10 AM": 5, "11 AM": 8, "12 PM": 10, "1 PM": 8, "2 PM": 6, "3 PM": 4 },
  { doctor: "Dr. Singh", "9 AM": 9, "10 AM": 12, "11 AM": 13, "12 PM": 15, "1 PM": 12, "2 PM": 10, "3 PM": 8 },
]

const doctorPerformance = [
  { name: "Dr. Sharma", consultations: 145, satisfaction: 4.8, avgTime: 14, incidents: 0 },
  { name: "Dr. Patel", consultations: 162, satisfaction: 4.5, avgTime: 16, incidents: 1 },
  { name: "Dr. Kumar", consultations: 138, satisfaction: 4.7, avgTime: 13, incidents: 0 },
  { name: "Dr. Singh", consultations: 155, satisfaction: 4.3, avgTime: 15, incidents: 2 },
]

export default function AnalyticsDashboard() {
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null)
  const [timeRange, setTimeRange] = useState<"week" | "month">("week")

  const getHeatmapColor = (value: number) => {
    if (value >= 12) return "bg-red-500"
    if (value >= 9) return "bg-orange-500"
    if (value >= 6) return "bg-yellow-500"
    return "bg-green-500"
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Doctor Analytics</h1>
          <p className="text-muted-foreground">Performance insights and operational metrics</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setTimeRange("week")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              timeRange === "week"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            Week
          </button>
          <button
            onClick={() => setTimeRange("month")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              timeRange === "month"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            Month
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-card p-6 rounded-xl border">
          <p className="text-sm text-muted-foreground mb-2">Avg Consultation Time</p>
          <p className="text-3xl font-bold text-primary">15.1 min</p>
          <p className="text-xs text-muted-foreground mt-2">↓ 2.3% vs last week</p>
        </div>
        <div className="bg-card p-6 rounded-xl border">
          <p className="text-sm text-muted-foreground mb-2">Patient Satisfaction</p>
          <p className="text-3xl font-bold text-accent">4.6/5</p>
          <p className="text-xs text-muted-foreground mt-2">↑ 0.2 vs last week</p>
        </div>
        <div className="bg-card p-6 rounded-xl border">
          <p className="text-sm text-muted-foreground mb-2">Avg Daily Patients</p>
          <p className="text-3xl font-bold">154</p>
          <p className="text-xs text-muted-foreground mt-2">↑ 12 vs last week</p>
        </div>
        <div className="bg-card p-6 rounded-xl border">
          <p className="text-sm text-muted-foreground mb-2">Peak Hour Load</p>
          <p className="text-3xl font-bold">12 PM</p>
          <p className="text-xs text-muted-foreground mt-2">62 patients/hr</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card p-6 rounded-xl border">
          <h2 className="text-xl font-semibold mb-4">Consultation Time & Volume</h2>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={consultationTimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="avgTime"
                stroke="hsl(var(--chart-1))"
                name="Avg Time (min)"
                strokeWidth={2}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="target"
                stroke="hsl(var(--chart-2))"
                name="Target (min)"
                strokeWidth={2}
                strokeDasharray="5 5"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="volume"
                stroke="hsl(var(--chart-4))"
                name="Patient Volume"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card p-6 rounded-xl border">
          <h2 className="text-xl font-semibold mb-4">Weekly Trend & Wait Times</h2>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={weeklyTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="patients"
                fill="hsl(var(--chart-1))"
                stroke="hsl(var(--chart-1))"
                name="Patients"
              />
              <Area
                type="monotone"
                dataKey="avgWait"
                fill="hsl(var(--chart-2))"
                stroke="hsl(var(--chart-2))"
                name="Avg Wait (min)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Peak Hours Heatmap */}
      <div className="bg-card p-6 rounded-xl border">
        <h2 className="text-xl font-semibold mb-4">Peak Hours Heatmap - Patient Load by Doctor</h2>
        <div className="overflow-x-auto">
          <div className="grid gap-2 p-2" style={{ gridTemplateColumns: "120px repeat(7, 1fr)" }}>
            <div className="font-semibold text-sm">Doctor</div>
            {["9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM"].map((time) => (
              <div key={time} className="font-semibold text-sm text-center text-muted-foreground">
                {time}
              </div>
            ))}

            {peakHourHeatmap.map((row) => (
              <>
                <div key={row.doctor} className="font-medium text-sm">
                  {row.doctor}
                </div>
                {["9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM"].map((time) => (
                  <div
                    key={`${row.doctor}-${time}`}
                    className={`${getHeatmapColor(row[time as keyof typeof row] as number)} text-white rounded-lg p-2 text-center font-semibold text-sm`}
                  >
                    {row[time as keyof typeof row]}
                  </div>
                ))}
              </>
            ))}
          </div>
        </div>
      </div>

      {/* Doctor Performance */}
      <div className="bg-card p-6 rounded-xl border">
        <h2 className="text-xl font-semibold mb-4">Doctor Performance Comparison</h2>
        <div className="space-y-4">
          {doctorPerformance.map((doctor, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedDoctor(selectedDoctor === doctor.name ? null : doctor.name)}
              className="p-4 rounded-lg border hover:bg-muted/50 cursor-pointer transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">{doctor.name}</h3>
                <div className="flex gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Consultations: </span>
                    <span className="font-semibold">{doctor.consultations}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Satisfaction: </span>
                    <span className="font-semibold text-accent">{doctor.satisfaction}/5</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Avg Consultation</p>
                  <p className="font-semibold">{doctor.avgTime} min</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Critical Incidents</p>
                  <p className={`font-semibold ${doctor.incidents > 0 ? "text-destructive" : "text-green-600"}`}>
                    {doctor.incidents}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Efficiency Rating</p>
                  <p className="font-semibold">{((doctor.satisfaction / 5) * 100).toFixed(0)}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-card p-6 rounded-xl border">
        <h2 className="text-xl font-semibold mb-4">System Performance Metrics</h2>
        <div className="space-y-4">
          {[
            { metric: "On-time Starts", value: "92%", status: "excellent" },
            { metric: "No-show Rate", value: "3.2%", status: "excellent" },
            { metric: "Avg Wait Time", value: "18 min", status: "good" },
            { metric: "Doctor Utilization", value: "78%", status: "good" },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between pb-4 border-b last:border-0">
              <span className="font-medium">{item.metric}</span>
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold">{item.value}</span>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    item.status === "excellent"
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                      : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                  }`}
                >
                  {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
