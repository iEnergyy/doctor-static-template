"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Calendar, Clock, MapPin, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const locations = [
  { id: "downtown", name: "Downtown Medical Center", address: "450 Park Avenue, Suite 800" },
  { id: "westside", name: "Westside Heart Clinic", address: "125 West 72nd Street" },
  { id: "brooklyn", name: "Brooklyn Cardiac Care", address: "789 Atlantic Avenue, Floor 3" },
]

const services = [
  "Comprehensive Heart Evaluation",
  "ECG & Stress Testing",
  "Cardiac Imaging",
  "Preventive Cardiology Consultation",
  "Arrhythmia Management",
  "Heart Failure Follow-up",
  "Second Opinion",
]

const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
]

export default function BookingPage() {
  const [submitted, setSubmitted] = useState(false)
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-accent" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-foreground mb-4">
            Appointment Request Received!
          </h1>
          <p className="text-muted-foreground mb-8">
            Thank you for booking with Dr. Mitchell. Our team will contact you 
            within 24 hours to confirm your appointment.
          </p>
          <div className="space-y-3">
            <Button asChild className="w-full">
              <Link href="/">Return to Homepage</Link>
            </Button>
            <Button variant="outline" asChild className="w-full bg-transparent">
              <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                Questions? Chat on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Homepage
          </Link>
        </div>
      </header>

      <main className="py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left Column - Info */}
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground mb-4 text-balance">
                Book Your Appointment
              </h1>
              <p className="text-muted-foreground text-lg mb-8">
                Take the first step towards better heart health. Fill out the form 
                and we'll confirm your appointment within 24 hours.
              </p>

              {/* Benefits */}
              <div className="space-y-4 mb-8">
                {[
                  { icon: Calendar, text: "Flexible scheduling to fit your life" },
                  { icon: Clock, text: "Same-week appointments often available" },
                  { icon: MapPin, text: "Three convenient locations" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-foreground">{item.text}</span>
                  </div>
                ))}
              </div>

              {/* Info Card */}
              <div className="bg-secondary/50 rounded-2xl p-6">
                <h3 className="font-semibold text-foreground mb-3">What to Bring</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Valid ID and insurance card</li>
                  <li>• List of current medications</li>
                  <li>• Previous cardiac test results (if any)</li>
                  <li>• List of questions or concerns</li>
                </ul>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Info */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Personal Information</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="John" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Doe" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="john@example.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="(555) 123-4567" required />
                  </div>
                </div>

                {/* Appointment Details */}
                <div className="space-y-4 pt-4 border-t border-border">
                  <h3 className="font-semibold text-foreground">Appointment Details</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="location">Preferred Location</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a location" />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map((loc) => (
                          <SelectItem key={loc.id} value={loc.id}>
                            <span className="font-medium">{loc.name}</span>
                            <span className="text-muted-foreground ml-2 text-sm">
                              - {loc.address}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Type of Service</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((service) => (
                          <SelectItem key={service} value={service.toLowerCase().replace(/ /g, "-")}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Preferred Date</Label>
                      <Input 
                        id="date" 
                        type="date" 
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time">Preferred Time</Label>
                      <Select value={selectedTime} onValueChange={setSelectedTime} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((time) => (
                            <SelectItem key={time} value={time}>
                              {time}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="space-y-4 pt-4 border-t border-border">
                  <h3 className="font-semibold text-foreground">Additional Information</h3>
                  <div className="space-y-2">
                    <Label htmlFor="reason">Reason for Visit</Label>
                    <Textarea 
                      id="reason" 
                      placeholder="Please briefly describe your symptoms or reason for the appointment..."
                      rows={4}
                    />
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Request Appointment
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to our privacy policy. 
                  Your information is secure and will only be used for appointment scheduling.
                </p>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
