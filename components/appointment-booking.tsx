"use client"

import { useState } from "react"

const specialties = ["Cardiology", "Neurology", "Orthopedics", "Dermatology", "General Medicine"]
const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM"]

const doctorDatabase: { [key: string]: any[] } = {
  Cardiology: [
    {
      id: 1,
      name: "Dr. Sharma",
      queue: 8,
      waitTime: "45 min",
      rating: 4.8,
      experience: "12 years",
      availability: 7,
      recommended: true,
    },
    {
      id: 2,
      name: "Dr. Kumar",
      queue: 5,
      waitTime: "25 min",
      rating: 4.7,
      experience: "10 years",
      availability: 10,
      recommended: true,
    },
  ],
  Neurology: [
    {
      id: 3,
      name: "Dr. Patel",
      queue: 12,
      waitTime: "65 min",
      rating: 4.6,
      experience: "15 years",
      availability: 3,
      recommended: false,
    },
    {
      id: 4,
      name: "Dr. Singh",
      queue: 3,
      waitTime: "15 min",
      rating: 4.9,
      experience: "8 years",
      availability: 12,
      recommended: true,
    },
  ],
  Orthopedics: [
    {
      id: 5,
      name: "Dr. Verma",
      queue: 10,
      waitTime: "55 min",
      rating: 4.5,
      experience: "14 years",
      availability: 5,
      recommended: false,
    },
    {
      id: 6,
      name: "Dr. Gupta",
      queue: 4,
      waitTime: "20 min",
      rating: 4.8,
      experience: "11 years",
      availability: 11,
      recommended: true,
    },
  ],
  Dermatology: [
    {
      id: 7,
      name: "Dr. Rao",
      queue: 7,
      waitTime: "35 min",
      rating: 4.7,
      experience: "9 years",
      availability: 8,
      recommended: true,
    },
    {
      id: 8,
      name: "Dr. Nair",
      queue: 11,
      waitTime: "60 min",
      rating: 4.4,
      experience: "13 years",
      availability: 4,
      recommended: false,
    },
  ],
  "General Medicine": [
    {
      id: 9,
      name: "Dr. Iyer",
      queue: 6,
      waitTime: "30 min",
      rating: 4.9,
      experience: "16 years",
      availability: 9,
      recommended: true,
    },
    {
      id: 10,
      name: "Dr. Bhat",
      queue: 14,
      waitTime: "75 min",
      rating: 4.3,
      experience: "7 years",
      availability: 1,
      recommended: false,
    },
  ],
}

export default function AppointmentBooking() {
  const [step, setStep] = useState(1)
  const [selectedSpecialty, setSelectedSpecialty] = useState("")
  const [selectedDoctor, setSelectedDoctor] = useState("")
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [patientName, setPatientName] = useState("")
  const [patientEmail, setPatientEmail] = useState("")
  const [patientPhone, setPatientPhone] = useState("")
  const [showRecommended, setShowRecommended] = useState(true)
  const [bookingConfirmed, setBookingConfirmed] = useState(false)

  const availableDoctors = selectedSpecialty
    ? doctorDatabase[selectedSpecialty]
        .filter((d) => !showRecommended || d.recommended)
        .sort((a, b) => b.availability - a.availability)
    : []

  const getAvailableTimeSlots = () => {
    const selectedDoctorData = availableDoctors.find((d) => d.name === selectedDoctor)
    if (!selectedDoctorData) return timeSlots

    const utilization = selectedDoctorData.queue / 15
    const availableCount = Math.max(2, Math.round(timeSlots.length * (1 - utilization)))
    return timeSlots.slice(0, availableCount)
  }

  const handleBooking = () => {
    setBookingConfirmed(true)
    setTimeout(() => {
      alert(
        `✓ Appointment confirmed!\n\nDoctor: ${selectedDoctor}\nDate: ${selectedDate}\nTime: ${selectedTime}\n\nConfirmation sent to ${patientEmail}`,
      )
      setStep(1)
      resetForm()
    }, 500)
  }

  const resetForm = () => {
    setSelectedSpecialty("")
    setSelectedDoctor("")
    setSelectedDate("")
    setSelectedTime("")
    setPatientName("")
    setPatientEmail("")
    setPatientPhone("")
    setBookingConfirmed(false)
  }

  const getWaitTimeColor = (waitTime: string) => {
    const minutes = Number.parseInt(waitTime)
    if (minutes <= 30) return "text-green-600"
    if (minutes <= 60) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress Indicator */}
      <div className="flex items-center justify-between mb-8">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex items-center flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold transition-colors ${
                step >= s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {s}
            </div>
            {s < 4 && (
              <div className={`flex-1 h-1 mx-2 transition-colors ${step > s ? "bg-primary" : "bg-muted"}`}></div>
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Specialty Selection */}
      {step === 1 && (
        <div className="bg-card p-8 rounded-xl border">
          <h2 className="text-2xl font-bold mb-2">Select Specialty</h2>
          <p className="text-muted-foreground mb-6">Choose your medical specialty</p>
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            {specialties.map((specialty) => (
              <button
                key={specialty}
                onClick={() => {
                  setSelectedSpecialty(specialty)
                  setStep(2)
                }}
                className={`p-4 rounded-lg border-2 transition-colors text-left font-medium ${
                  selectedSpecialty === specialty
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border hover:border-primary"
                }`}
              >
                {specialty}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Doctor Selection with Smart Recommendations */}
      {step === 2 && (
        <div className="bg-card p-8 rounded-xl border">
          <h2 className="text-2xl font-bold mb-2">Select Doctor - {selectedSpecialty}</h2>
          <p className="text-muted-foreground mb-4">Choose from available doctors</p>

          <div className="mb-6 flex items-center gap-3">
            <button
              onClick={() => setShowRecommended(!showRecommended)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                showRecommended
                  ? "bg-accent text-accent-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {showRecommended ? "Recommended Only" : "Show All"}
            </button>
            <span className="text-sm text-muted-foreground">
              {availableDoctors.length} doctor{availableDoctors.length !== 1 ? "s" : ""} available
            </span>
          </div>

          <div className="space-y-4 mb-6">
            {availableDoctors.map((doctor) => (
              <div
                key={doctor.id}
                onClick={() => {
                  setSelectedDoctor(doctor.name)
                  setStep(3)
                }}
                className={`p-5 rounded-lg border-2 cursor-pointer transition-all hover:border-primary ${
                  selectedDoctor === doctor.name ? "border-primary bg-primary/5" : "border-border"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-lg">{doctor.name}</h3>
                      {doctor.recommended && (
                        <span className="px-2 py-1 bg-accent/20 text-accent text-xs font-semibold rounded-full">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      ⭐ {doctor.rating} • {doctor.experience} experience
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground mb-1">Available Slots</p>
                    <p className="font-bold text-lg text-accent">{doctor.availability}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div className="bg-muted/50 p-2 rounded">
                    <p className="text-muted-foreground text-xs">Current Queue</p>
                    <p className="font-semibold">{doctor.queue} patients</p>
                  </div>
                  <div className="bg-muted/50 p-2 rounded">
                    <p className="text-muted-foreground text-xs">Estimated Wait</p>
                    <p className={`font-semibold ${getWaitTimeColor(doctor.waitTime)}`}>{doctor.waitTime}</p>
                  </div>
                  <div className="bg-muted/50 p-2 rounded">
                    <p className="text-muted-foreground text-xs">Utilization</p>
                    <p className="font-semibold">{Math.round((doctor.queue / 15) * 100)}%</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setStep(1)}
            className="px-4 py-2 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 font-medium"
          >
            Back
          </button>
        </div>
      )}

      {/* Step 3: Date & Time Selection */}
      {step === 3 && (
        <div className="bg-card p-8 rounded-xl border">
          <h2 className="text-2xl font-bold mb-2">Select Date & Time</h2>
          <p className="text-muted-foreground mb-6">Pick your preferred appointment slot</p>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              className="w-full px-4 py-2 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">Available Time Slots</label>
            <div className="grid grid-cols-3 gap-2">
              {getAvailableTimeSlots().map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`p-3 rounded-lg border-2 transition-colors font-medium ${
                    selectedTime === time
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border hover:border-primary"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
            {getAvailableTimeSlots().length < timeSlots.length && (
              <p className="text-xs text-muted-foreground mt-2">
                Limited slots available due to doctor's current workload
              </p>
            )}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(2)}
              className="flex-1 px-4 py-2 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 font-medium"
            >
              Back
            </button>
            <button
              onClick={() => setStep(4)}
              disabled={!selectedDate || !selectedTime}
              className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 font-medium disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Patient Information & Confirmation */}
      {step === 4 && (
        <div className="bg-card p-8 rounded-xl border">
          <h2 className="text-2xl font-bold mb-2">Confirm Your Appointment</h2>
          <p className="text-muted-foreground mb-6">Review and confirm your appointment details</p>

          {/* Booking Summary */}
          <div className="bg-accent/10 border border-accent/20 p-5 rounded-lg mb-6">
            <h3 className="font-semibold mb-3">Appointment Summary</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground mb-1">Doctor</p>
                <p className="font-semibold text-base">{selectedDoctor}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Specialty</p>
                <p className="font-semibold text-base">{selectedSpecialty}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Date</p>
                <p className="font-semibold text-base">{selectedDate}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Time</p>
                <p className="font-semibold text-base">{selectedTime}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <h3 className="font-semibold">Your Information</h3>
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-2 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={patientEmail}
                onChange={(e) => setPatientEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Phone Number</label>
              <input
                type="tel"
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                placeholder="Enter your phone number"
                className="w-full px-4 py-2 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(3)}
              className="flex-1 px-4 py-2 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 font-medium"
            >
              Back
            </button>
            <button
              onClick={handleBooking}
              disabled={!patientName || !patientEmail || !patientPhone || bookingConfirmed}
              className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {bookingConfirmed ? "Confirming..." : "Confirm Booking"}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
