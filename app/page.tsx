"use client"

import { useState } from "react"
import Navbar from "@/components/navbar"
import PatientDashboard from "@/components/patient-dashboard"
import DoctorLoadBalancing from "@/components/doctor-load-balancing"
import AnalyticsDashboard from "@/components/analytics-dashboard"
import AppointmentBooking from "@/components/appointment-booking"

export default function Home() {
  const [currentView, setCurrentView] = useState<"home" | "dashboard" | "doctors" | "analytics" | "booking">("home")
  const [userRole, setUserRole] = useState<"patient" | "doctor" | null>(null)

  return (
    <main className="min-h-screen bg-background">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} userRole={userRole} setUserRole={setUserRole} />

      {/* Main Content */}
      <div className="flex flex-col">
        {!userRole ? (
          // Landing Page
          <div className="flex-1">
            <div className="container mx-auto px-4 py-8 md:py-16">
              <div className="flex flex-col gap-8 max-w-4xl mx-auto">
                {/* Hero Section */}
                <section className="text-center py-8 md:py-16 space-y-6">
                  <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-balance">
                    Smart OPD Queue Management
                  </h1>
                  <p className="text-base sm:text-lg md:text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
                    Real-time patient load balancing and intelligent doctor scheduling to reduce waiting times and
                    burnout
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                    <button
                      onClick={() => setUserRole("patient")}
                      className="px-6 sm:px-8 py-3 sm:py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 font-semibold transition-colors"
                    >
                      I'm a Patient
                    </button>
                    <button
                      onClick={() => setUserRole("doctor")}
                      className="px-6 sm:px-8 py-3 sm:py-4 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 font-semibold transition-colors"
                    >
                      I'm a Doctor
                    </button>
                  </div>
                </section>

                {/* Features Section */}
                <section className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 py-8 md:py-12">
                  <div className="bg-card p-6 md:p-8 rounded-xl border hover:border-primary transition-colors">
                    <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4 text-2xl">
                      📊
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold mb-3">Real-Time Queue Data</h3>
                    <p className="text-sm md:text-base text-muted-foreground">
                      See current patient load and estimated waiting times for each doctor
                    </p>
                  </div>

                  <div className="bg-card p-6 md:p-8 rounded-xl border hover:border-primary transition-colors">
                    <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4 text-2xl">
                      ⚡
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold mb-3">Smart Load Balancing</h3>
                    <p className="text-sm md:text-base text-muted-foreground">
                      Auto-redirect appointments to nearby doctors with shorter queues
                    </p>
                  </div>

                  <div className="bg-card p-6 md:p-8 rounded-xl border hover:border-primary transition-colors sm:col-span-2 md:col-span-1">
                    <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4 text-2xl">
                      📈
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold mb-3">Doctor Analytics</h3>
                    <p className="text-sm md:text-base text-muted-foreground">
                      Track peak hours, consultation times, and optimize schedules
                    </p>
                  </div>
                </section>
              </div>
            </div>
          </div>
        ) : currentView === "home" ? (
          // User Home
          <div className="flex-1">
            <div className="container mx-auto px-4 py-8 md:py-16">
              <div className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Welcome, {userRole === "patient" ? "Patient" : "Doctor"}
                </h2>
                <p className="text-muted-foreground mb-8">
                  {userRole === "patient"
                    ? "Book your appointment or check available doctors"
                    : "Monitor your queue and view system analytics"}
                </p>
                {userRole === "patient" ? (
                  <button
                    onClick={() => setCurrentView("booking")}
                    className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 font-semibold"
                  >
                    Book an Appointment
                  </button>
                ) : (
                  <button
                    onClick={() => setCurrentView("dashboard")}
                    className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 font-semibold"
                  >
                    View Your Queue
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1">
            <div className="container mx-auto px-4 py-8">
              {currentView === "dashboard" ? (
                <PatientDashboard />
              ) : currentView === "doctors" ? (
                <DoctorLoadBalancing />
              ) : currentView === "analytics" ? (
                <AnalyticsDashboard />
              ) : currentView === "booking" ? (
                <AppointmentBooking />
              ) : null}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t bg-card/50 backdrop-blur mt-12 md:mt-20">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">OPD Manager</h3>
              <p className="text-sm text-muted-foreground">
                Intelligent queue management for optimal healthcare delivery
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Patients</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Book Appointment</li>
                <li>View Doctors</li>
                <li>Track Queue</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Doctors</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Monitor Queue</li>
                <li>Load Balancing</li>
                <li>Analytics</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 OPD Manager. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
