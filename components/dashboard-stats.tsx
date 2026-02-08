"use client"

import { useData } from "@/lib/data-context"
import { Stethoscope, Users, CalendarCheck } from "lucide-react"

export function DashboardStats() {
  const { doctors, patients, appointments } = useData()
  const scheduled = appointments.filter((a) => a.status === "scheduled").length

  const stats = [
    {
      label: "Doctors",
      value: doctors.length,
      icon: Stethoscope,
      color: "text-[#0D9488]",
      bg: "bg-[#F0FDFA]",
    },
    {
      label: "Patients",
      value: patients.length,
      icon: Users,
      color: "text-[#0D9488]",
      bg: "bg-[#F0FDFA]",
    },
    {
      label: "Appointments",
      value: appointments.length,
      icon: CalendarCheck,
      color: "text-[#0D9488]",
      bg: "bg-[#F0FDFA]",
    },
    {
      label: "Upcoming",
      value: scheduled,
      icon: CalendarCheck,
      color: "text-[#B45309]",
      bg: "bg-[#FFFBEB]",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex items-center gap-4 rounded-lg border bg-card p-4"
        >
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${stat.bg}`}
          >
            <stat.icon className={`h-5 w-5 ${stat.color}`} />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
