"use client"

import React, { createContext, useContext, useState, useCallback } from "react"
import type { Doctor, Patient, Appointment } from "./types"
import {
  sampleDoctors,
  samplePatients,
  sampleAppointments,
} from "./sample-data"

interface DataContextType {
  // Doctors
  doctors: Doctor[]
  addDoctor: (doctor: Omit<Doctor, "id">) => void
  updateDoctor: (id: string, doctor: Omit<Doctor, "id">) => void
  deleteDoctor: (id: string) => void
  // Patients
  patients: Patient[]
  addPatient: (patient: Omit<Patient, "id">) => void
  updatePatient: (id: string, patient: Omit<Patient, "id">) => void
  deletePatient: (id: string) => void
  // Appointments
  appointments: Appointment[]
  addAppointment: (appointment: Omit<Appointment, "id">) => void
  updateAppointment: (id: string, appointment: Omit<Appointment, "id">) => void
  deleteAppointment: (id: string) => void
  // Helpers
  getDoctorName: (id: string) => string
  getPatientName: (id: string) => string
}

const DataContext = createContext<DataContextType | undefined>(undefined)

let nextId = 100

function generateId(prefix: string) {
  nextId++
  return `${prefix}${nextId}`
}

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [doctors, setDoctors] = useState<Doctor[]>(sampleDoctors)
  const [patients, setPatients] = useState<Patient[]>(samplePatients)
  const [appointments, setAppointments] =
    useState<Appointment[]>(sampleAppointments)

  // --- Doctor CRUD ---
  const addDoctor = useCallback((doctor: Omit<Doctor, "id">) => {
    setDoctors((prev) => [...prev, { ...doctor, id: generateId("d") }])
  }, [])

  const updateDoctor = useCallback(
    (id: string, doctor: Omit<Doctor, "id">) => {
      setDoctors((prev) =>
        prev.map((d) => (d.id === id ? { ...doctor, id } : d))
      )
    },
    []
  )

  const deleteDoctor = useCallback(
    (id: string) => {
      setDoctors((prev) => prev.filter((d) => d.id !== id))
      setAppointments((prev) => prev.filter((a) => a.doctorId !== id))
    },
    []
  )

  // --- Patient CRUD ---
  const addPatient = useCallback((patient: Omit<Patient, "id">) => {
    setPatients((prev) => [...prev, { ...patient, id: generateId("p") }])
  }, [])

  const updatePatient = useCallback(
    (id: string, patient: Omit<Patient, "id">) => {
      setPatients((prev) =>
        prev.map((p) => (p.id === id ? { ...patient, id } : p))
      )
    },
    []
  )

  const deletePatient = useCallback(
    (id: string) => {
      setPatients((prev) => prev.filter((p) => p.id !== id))
      setAppointments((prev) => prev.filter((a) => a.patientId !== id))
    },
    []
  )

  // --- Appointment CRUD ---
  const addAppointment = useCallback(
    (appointment: Omit<Appointment, "id">) => {
      setAppointments((prev) => [
        ...prev,
        { ...appointment, id: generateId("a") },
      ])
    },
    []
  )

  const updateAppointment = useCallback(
    (id: string, appointment: Omit<Appointment, "id">) => {
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...appointment, id } : a))
      )
    },
    []
  )

  const deleteAppointment = useCallback((id: string) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id))
  }, [])

  // --- Helpers ---
  const getDoctorName = useCallback(
    (id: string) => {
      const doc = doctors.find((d) => d.id === id)
      return doc ? `Dr. ${doc.firstName} ${doc.lastName}` : "Unknown"
    },
    [doctors]
  )

  const getPatientName = useCallback(
    (id: string) => {
      const pat = patients.find((p) => p.id === id)
      return pat ? `${pat.firstName} ${pat.lastName}` : "Unknown"
    },
    [patients]
  )

  return (
    <DataContext.Provider
      value={{
        doctors,
        addDoctor,
        updateDoctor,
        deleteDoctor,
        patients,
        addPatient,
        updatePatient,
        deletePatient,
        appointments,
        addAppointment,
        updateAppointment,
        deleteAppointment,
        getDoctorName,
        getPatientName,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error("useData must be used within a DataProvider")
  }
  return context
}
