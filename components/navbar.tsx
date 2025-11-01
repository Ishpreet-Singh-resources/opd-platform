"use client"

import { useState } from "react"

interface NavbarProps {
  currentView: string
  setCurrentView: (view: any) => void
  userRole: string | null
  setUserRole: (role: any) => void
}

export default function Navbar({ currentView, setCurrentView, userRole, setUserRole }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="border-b bg-card/50 backdrop-blur sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
            ⊕
          </div>
          <span className="text-lg font-bold text-primary hidden sm:inline">OPD Manager</span>
        </div>

        {/* Desktop Navigation */}
        {userRole && (
          <div className="hidden md:flex items-center gap-6">
            {userRole === "patient" ? (
              <>
                <button
                  onClick={() => {
                    setCurrentView("booking")
                    setIsOpen(false)
                  }}
                  className={`font-medium transition-colors ${
                    currentView === "booking" ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Book Appointment
                </button>
                <button
                  onClick={() => {
                    setCurrentView("doctors")
                    setIsOpen(false)
                  }}
                  className={`font-medium transition-colors ${
                    currentView === "doctors" ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  View Doctors
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    setCurrentView("dashboard")
                    setIsOpen(false)
                  }}
                  className={`font-medium transition-colors ${
                    currentView === "dashboard" ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  My Queue
                </button>
                <button
                  onClick={() => {
                    setCurrentView("doctors")
                    setIsOpen(false)
                  }}
                  className={`font-medium transition-colors ${
                    currentView === "doctors" ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Load Balancing
                </button>
                <button
                  onClick={() => {
                    setCurrentView("analytics")
                    setIsOpen(false)
                  }}
                  className={`font-medium transition-colors ${
                    currentView === "analytics" ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Analytics
                </button>
              </>
            )}
          </div>
        )}

        <div className="flex items-center gap-3">
          {/* Mobile Menu Button */}
          {userRole && (
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden px-3 py-2 rounded-lg hover:bg-muted transition-colors"
            >
              <div className="w-5 h-5 flex flex-col justify-between">
                <span
                  className={`h-0.5 w-full bg-foreground transition-transform ${
                    isOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                />
                <span className={`h-0.5 w-full bg-foreground ${isOpen ? "opacity-0" : ""}`} />
                <span
                  className={`h-0.5 w-full bg-foreground transition-transform ${
                    isOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                />
              </div>
            </button>
          )}

          <button
            onClick={() => {
              setUserRole(null)
              setIsOpen(false)
            }}
            className="px-4 py-2 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 font-medium text-sm"
          >
            {userRole ? "Logout" : "Exit"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && userRole && (
        <div className="md:hidden border-t bg-card/80 backdrop-blur">
          <div className="container mx-auto px-4 py-3 space-y-2">
            {userRole === "patient" ? (
              <>
                <button
                  onClick={() => {
                    setCurrentView("booking")
                    setIsOpen(false)
                  }}
                  className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                    currentView === "booking" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  Book Appointment
                </button>
                <button
                  onClick={() => {
                    setCurrentView("doctors")
                    setIsOpen(false)
                  }}
                  className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                    currentView === "doctors" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  View Doctors
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    setCurrentView("dashboard")
                    setIsOpen(false)
                  }}
                  className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                    currentView === "dashboard" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  My Queue
                </button>
                <button
                  onClick={() => {
                    setCurrentView("doctors")
                    setIsOpen(false)
                  }}
                  className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                    currentView === "doctors" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  Load Balancing
                </button>
                <button
                  onClick={() => {
                    setCurrentView("analytics")
                    setIsOpen(false)
                  }}
                  className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                    currentView === "analytics" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  Analytics
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
