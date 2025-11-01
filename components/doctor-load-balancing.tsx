"use client"

import { useState } from "react"
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts"

const doctorLoadData = [
  {
    id: 1,
    name: "Dr. Sharma",
    patients: 8,
    capacity: 15,
    status: "optimal",
    specialty: "Cardiology",
    shift: "9 AM - 1 PM",
    consultationTime: 12,
    incidents: 0,
  },
  {
    id: 2,
    name: "Dr. Patel",
    patients: 12,
    capacity: 15,
    status: "moderate",
    specialty: "Cardiology",
    shift: "10 AM - 2 PM",
    consultationTime: 14,
    incidents: 1,
  },
  {
    id: 3,
    name: "Dr. Kumar",
    patients: 5,
    capacity: 15,
    status: "light",
    specialty: "Cardiology",
    shift: "1 PM - 5 PM",
    consultationTime: 11,
    incidents: 0,
  },
  {
    id: 4,
    name: "Dr. Singh",
    patients: 15,
    capacity: 15,
    status: "full",
    specialty: "Cardiology",
    shift: "9 AM - 1 PM",
    consultationTime: 13,
    incidents: 2,
  },
]

const loadDistribution = [
  { name: "Optimal (< 60%)", value: 1 },
  { name: "Moderate (60-80%)", value: 1 },
  { name: "Heavy (80-95%)", value: 1 },
  { name: "Full (95-100%)", value: 1 },
]

const loadTrendData = [
  { time: "9 AM", avgLoad: 45, doctors: 4 },
  { time: "10 AM", avgLoad: 62, doctors: 4 },
  { time: "11 AM", avgLoad: 78, doctors: 4 },
  { time: "12 PM", avgLoad: 85, doctors: 4 },
  { time: "1 PM", avgLoad: 72, doctors: 3 },
  { time: "2 PM", avgLoad: 58, doctors: 3 },
  { time: "3 PM", avgLoad: 42, doctors: 2 },
]

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-4))", "hsl(var(--chart-3))"]

export default function DoctorLoadBalancing() {
  const [redirecting, setRedirecting] = useState<number | null>(null)
  const [expandedDoctor, setExpandedDoctor] = useState<number | null>(null)
  const [doctorStates, setDoctorStates] = useState(doctorLoadData)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "optimal":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "moderate":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "heavy":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      case "full":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const findOptimalTarget = (sourceDoctorId: number) => {
    return doctorStates
      .filter((d) => d.id !== sourceDoctorId)
      .sort((a, b) => a.patients / a.capacity - b.patients / b.capacity)[0]
  }

  const getUtilization = (patients: number, capacity: number) => (patients / capacity) * 100

  const handleRedirect = (doctorId: number) => {
    const source = doctorStates.find((d) => d.id === doctorId)
    const target = findOptimalTarget(doctorId)

    if (source && target && source.patients > 0) {
      setRedirecting(doctorId)
      setTimeout(() => {
        setDoctorStates((prev) =>
          prev.map((d) => {
            if (d.id === doctorId && d.patients > 0) {
              return { ...d, patients: d.patients - 1 }
            }
            if (d.id === target.id) {
              return { ...d, patients: d.patients + 1 }
            }
            return d
          }),
        )
        setRedirecting(null)
      }, 500)
    }
  }

  const totalCapacity = doctorStates.reduce((sum, d) => sum + d.capacity, 0)
  const totalPatients = doctorStates.reduce((sum, d) => sum + d.patients, 0)
  const overallUtilization = (totalPatients / totalCapacity) * 100

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Load Balancing Dashboard</h1>
        <p className="text-muted-foreground">Real-time doctor workload distribution and optimization</p>
      </div>

      {/* Overall System Health */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-card p-6 rounded-xl border">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Total Patients</h3>
          <p className="text-3xl font-bold text-primary">{totalPatients}</p>
          <p className="text-xs text-muted-foreground mt-2">across {doctorStates.length} doctors</p>
        </div>
        <div className="bg-card p-6 rounded-xl border">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">System Utilization</h3>
          <p className="text-3xl font-bold">{overallUtilization.toFixed(0)}%</p>
          <p className="text-xs text-muted-foreground mt-2">of total capacity</p>
        </div>
        <div className="bg-card p-6 rounded-xl border">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Avg Wait Time</h3>
          <p className="text-3xl font-bold">{Math.round((totalPatients * 13) / 4)} min</p>
          <p className="text-xs text-muted-foreground mt-2">estimated</p>
        </div>
      </div>

      {/* Load Distribution Chart */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-card p-6 rounded-xl border">
          <h2 className="text-xl font-semibold mb-4">Load Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={loadDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {COLORS.map((color, index) => (
                  <Cell key={`cell-${index}`} fill={color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card p-6 rounded-xl border">
          <h2 className="text-xl font-semibold mb-4">Load Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={loadTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="avgLoad" stroke="hsl(var(--chart-1))" name="Avg Load %" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Doctor Load Cards */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Individual Doctor Status</h2>
        <div className="space-y-4">
          {doctorStates.map((doctor) => {
            const utilization = getUtilization(doctor.patients, doctor.capacity)
            const isExpanded = expandedDoctor === doctor.id

            return (
              <div key={doctor.id} className="bg-card p-6 rounded-xl border transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{doctor.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {doctor.specialty} • {doctor.shift}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(doctor.status)}`}>
                    {doctor.status.charAt(0).toUpperCase() + doctor.status.slice(1)}
                  </span>
                </div>

                <div className="w-full bg-muted rounded-full h-3 mb-4 overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${Math.min(utilization, 100)}%` }}
                  ></div>
                </div>

                <div className="grid grid-cols-4 gap-3 text-sm mb-4">
                  <div>
                    <p className="text-muted-foreground mb-1">Current</p>
                    <p className="font-semibold text-lg">{doctor.patients}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Capacity</p>
                    <p className="font-semibold text-lg">{doctor.capacity}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Available</p>
                    <p className="font-semibold text-lg text-accent">{doctor.capacity - doctor.patients}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Util.</p>
                    <p className="font-semibold text-lg">{utilization.toFixed(0)}%</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setExpandedDoctor(isExpanded ? null : doctor.id)}
                    className="flex-1 px-3 py-2 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 text-sm font-medium transition-colors"
                  >
                    {isExpanded ? "Hide" : "Details"}
                  </button>
                  {doctor.status === "full" && (
                    <button
                      onClick={() => handleRedirect(doctor.id)}
                      disabled={redirecting === doctor.id}
                      className="flex-1 px-3 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 text-sm font-medium disabled:opacity-50 transition-colors"
                    >
                      {redirecting === doctor.id ? "Redirecting..." : "Redirect"}
                    </button>
                  )}
                </div>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground mb-1">Avg Consultation</p>
                        <p className="font-semibold">{doctor.consultationTime} min</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Critical Incidents</p>
                        <p className={`font-semibold ${doctor.incidents > 0 ? "text-destructive" : "text-green-600"}`}>
                          {doctor.incidents}
                        </p>
                      </div>
                    </div>
                    <div className="bg-muted/50 p-3 rounded-lg text-sm">
                      <p className="text-muted-foreground mb-2">Est. Completion Time</p>
                      <p className="font-semibold">
                        {Math.round(doctor.patients * doctor.consultationTime)} minutes from now
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-accent/10 border border-accent/20 p-6 rounded-xl">
        <h2 className="text-lg font-semibold mb-3">Smart Recommendations</h2>
        <ul className="space-y-2 text-sm">
          {doctorStates.find((d) => d.status === "full") && (
            <li className="flex items-start gap-3">
              <span className="text-accent text-lg">→</span>
              <span>
                {doctorStates.find((d) => d.status === "full")?.name} is at full capacity. Redirect new patients to{" "}
                {findOptimalTarget(doctorStates.find((d) => d.status === "full")!.id)?.name}
              </span>
            </li>
          )}
          {doctorStates.filter((d) => d.status === "moderate").length > 0 && (
            <li className="flex items-start gap-3">
              <span className="text-accent text-lg">→</span>
              <span>
                Doctors approaching capacity:{" "}
                {doctorStates
                  .filter((d) => d.status === "moderate")
                  .map((d) => d.name)
                  .join(", ")}{" "}
                - Consider scheduling follow-ups with available doctors
              </span>
            </li>
          )}
          {doctorStates.find((d) => d.status === "light" || d.status === "optimal") && (
            <li className="flex items-start gap-3">
              <span className="text-accent text-lg">→</span>
              <span>
                {findOptimalTarget(1)?.name} has good availability - ideal for redirected and walk-in patients
              </span>
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}
