"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Toaster } from "@/components/ui/sonner"
import { DataProvider } from "@/lib/data-context"
import { DashboardStats } from "@/components/dashboard-stats"
import { DoctorsPanel } from "@/components/doctors-panel"
import { PatientsPanel } from "@/components/patients-panel"
import { AppointmentsPanel } from "@/components/appointments-panel"
import { ErdDiagram } from "@/components/erd-diagram"
import { Stethoscope, Users, CalendarCheck, Activity } from "lucide-react"

export default function Page() {
  return (
    <DataProvider>
      <div className="min-h-screen bg-muted/30">
        {/* Header */}
        <header className="border-b bg-card">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-6 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0D9488]">
              <Activity className="h-5 w-5 text-[#F0FDFA]" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">
                MedCRUD Clinic Manager
              </h1>
              <p className="text-xs text-muted-foreground">
                Django-Style CRUD Operations &mdash; Doctors, Patients &
                Appointments
              </p>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-6 py-8">
          <div className="flex flex-col gap-8">
            {/* Stats */}
            <DashboardStats />

            {/* ERD Diagram */}
            <ErdDiagram />

            {/* CRUD Tabs */}
            <Tabs defaultValue="appointments" className="w-full">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="doctors" className="gap-2">
                  <Stethoscope className="h-4 w-4" />
                  Doctors
                </TabsTrigger>
                <TabsTrigger value="patients" className="gap-2">
                  <Users className="h-4 w-4" />
                  Patients
                </TabsTrigger>
                <TabsTrigger value="appointments" className="gap-2">
                  <CalendarCheck className="h-4 w-4" />
                  Appointments
                </TabsTrigger>
              </TabsList>

              <TabsContent value="doctors" className="mt-6">
                <DoctorsPanel />
              </TabsContent>
              <TabsContent value="patients" className="mt-6">
                <PatientsPanel />
              </TabsContent>
              <TabsContent value="appointments" className="mt-6">
                <AppointmentsPanel />
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
      <Toaster position="bottom-right" />
    </DataProvider>
  )
}
