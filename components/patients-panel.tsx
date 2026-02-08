"use client"

import React from "react"

import { useState } from "react"
import { useData } from "@/lib/data-context"
import type { Patient } from "@/lib/types"
import { toast } from "sonner"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const emptyForm = {
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  email: "",
  phone: "",
}

export function PatientsPanel() {
  const { patients, addPatient, updatePatient, deletePatient } = useData()
  const [formOpen, setFormOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)

  function openCreate() {
    setEditingId(null)
    setForm(emptyForm)
    setFormOpen(true)
  }

  function openEdit(patient: Patient) {
    setEditingId(patient.id)
    setForm({
      firstName: patient.firstName,
      lastName: patient.lastName,
      dateOfBirth: patient.dateOfBirth,
      email: patient.email,
      phone: patient.phone,
    })
    setFormOpen(true)
  }

  function openDelete(id: string) {
    setDeletingId(id)
    setDeleteOpen(true)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.firstName || !form.lastName || !form.dateOfBirth) {
      toast.error("Please fill in all required fields.")
      return
    }
    if (editingId) {
      updatePatient(editingId, form)
      toast.success("Patient updated successfully.")
    } else {
      addPatient(form)
      toast.success("Patient created successfully.")
    }
    setFormOpen(false)
  }

  function handleDelete() {
    if (deletingId) {
      deletePatient(deletingId)
      toast.success("Patient deleted successfully.")
    }
    setDeleteOpen(false)
    setDeletingId(null)
  }

  function formatDate(dateStr: string) {
    if (!dateStr) return ""
    const d = new Date(dateStr + "T00:00:00")
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Patients</h2>
          <p className="text-sm text-muted-foreground">
            View and manage patient records.
          </p>
        </div>
        <Button onClick={openCreate} className="bg-[#0D9488] hover:bg-[#0F766E] text-[#F0FDFA]">
          <Plus className="mr-2 h-4 w-4" />
          Add Patient
        </Button>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40">
              <TableHead>Name</TableHead>
              <TableHead>Date of Birth</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {patients.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-24 text-center text-muted-foreground"
                >
                  No patients found. Add one to get started.
                </TableCell>
              </TableRow>
            ) : (
              patients.map((pat) => (
                <TableRow key={pat.id}>
                  <TableCell className="font-medium">
                    {pat.firstName} {pat.lastName}
                  </TableCell>
                  <TableCell>{formatDate(pat.dateOfBirth)}</TableCell>
                  <TableCell>{pat.email}</TableCell>
                  <TableCell>{pat.phone}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEdit(pat)}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span className="sr-only">Edit</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-destructive hover:text-destructive bg-transparent"
                        onClick={() => openDelete(pat.id)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span className="sr-only">Delete</span>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Create / Edit Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Patient" : "Add New Patient"}
            </DialogTitle>
            <DialogDescription>
              {editingId
                ? "Update the patient's information below."
                : "Fill in the details to register a new patient."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="pat-first">First Name *</Label>
                <Input
                  id="pat-first"
                  value={form.firstName}
                  onChange={(e) =>
                    setForm({ ...form, firstName: e.target.value })
                  }
                  placeholder="Alice"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="pat-last">Last Name *</Label>
                <Input
                  id="pat-last"
                  value={form.lastName}
                  onChange={(e) =>
                    setForm({ ...form, lastName: e.target.value })
                  }
                  placeholder="Johnson"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="pat-dob">Date of Birth *</Label>
              <Input
                id="pat-dob"
                type="date"
                value={form.dateOfBirth}
                onChange={(e) =>
                  setForm({ ...form, dateOfBirth: e.target.value })
                }
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="pat-email">Email</Label>
              <Input
                id="pat-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="patient@email.com"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="pat-phone">Phone</Label>
              <Input
                id="pat-phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="(555) 000-0000"
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setFormOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="bg-[#0D9488] hover:bg-[#0F766E] text-[#F0FDFA]">
                {editingId ? "Save Changes" : "Create Patient"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Patient</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this patient? This will also remove
              all associated appointments. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
