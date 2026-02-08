// ERD: Doctor (1) --< Appointment >-- (1) Patient
// Each appointment belongs to exactly one Doctor and one Patient.

export interface Doctor {
  id: string
  firstName: string
  lastName: string
  specialization: string
  email: string
  phone: string
}

export interface Patient {
  id: string
  firstName: string
  lastName: string
  dateOfBirth: string
  email: string
  phone: string
}

export type AppointmentStatus = "scheduled" | "completed" | "cancelled"

export interface Appointment {
  id: string
  doctorId: string   // FK -> Doctor.id
  patientId: string  // FK -> Patient.id
  date: string
  time: string
  status: AppointmentStatus
  notes: string
}
