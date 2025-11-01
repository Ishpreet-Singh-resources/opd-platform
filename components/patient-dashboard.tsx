"use client"

import { useState } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const mockQueueData = [
  { doctor: "Dr. Sharma", queue: 8, waitTime: "45 min", specialty: "Cardiology", distance: "0.5 km", rating: 4.8 },
  { doctor: "Dr. Patel", queue: 12, waitTime: "65 min", specialty: "Cardiology", distance: "1.2 km", rating: 4.6 },
  { doctor: "Dr. Kumar", queue: 5, waitTime: "25 min", specialty: "Cardiology", distance: "2.1 km", rating: 4.7 },
  { doctor: "Dr. Singh", queue: 15, waitTime: "85 min", specialty: "Cardiology", distance: "0.8 km", rating: 4.5 },
]

const peakHourData = [
  { time: "9 AM", patients: 12, avgWait: 15 },
  { time: "10 AM", patients: 28, avgWait: 35 },
  { time: "11 AM", patients: 45, avgWait: 52 },
  { time: "12 PM", patients: 52, avgWait: 68 },
  { time: "1 PM", patients: 38, avgWait: 55 },
  { time: "2 PM", patients: 24, avgWait: 32 },
  { time: "3 PM", patients: 16, avgWait: 18 },
]

export default function PatientDashboard() {
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Available Doctors</h1>
        <p className="text-muted-foreground">Real-time queue status and waiting times</p>
      </div>

      {/* Queue Status Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {mockQueueData.map((doctor, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedDoctor(doctor)}
            className="bg-card p-6 rounded-xl border hover:border-primary cursor-pointer transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold">{doctor.doctor}</h3>
                <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-primary">{doctor.queue}</div>
                <p className="text-xs text-muted-foreground">in queue</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-muted-foreground">Wait Time</p>
                <p className="font-semibold text-lg">{doctor.waitTime}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Distance</p>
                <p className="font-semibold">{doctor.distance}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium">⭐ {doctor.rating}</span>
              </div>
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 text-sm font-medium">
                Select
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Analytics Section */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold mb-2">Peak Hours Analysis</h2>
          <p className="text-muted-foreground mb-4">Average patients and waiting times by hour</p>
        </div>

        <div className="bg-card p-6 rounded-xl border">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={peakHourData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="patients" fill="hsl(var(--chart-1))" />
              <Bar dataKey="avgWait" fill="hsl(var(--chart-2))" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Selected Doctor Details */}
      {selectedDoctor && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-card rounded-xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">{selectedDoctor.doctor}</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Specialty:</span>
                <span className="font-semibold">{selectedDoctor.specialty}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Current Queue:</span>
                <span className="font-semibold">{selectedDoctor.queue} patients</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Est. Wait:</span>
                <span className="font-semibold text-primary">{selectedDoctor.waitTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Distance:</span>
                <span className="font-semibold">{selectedDoctor.distance}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedDoctor(null)}
                className="flex-1 px-4 py-2 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80"
              >
                Close
              </button>
              <button className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 font-semibold">
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
