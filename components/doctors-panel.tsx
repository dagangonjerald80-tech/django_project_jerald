"use client"

import React from "react"

import { useState } from "react"
import { useData } from "@/lib/data-context"
import type { Doctor } from "@/lib/types"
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
  specialization: "",
  email: "",
  phone: "",
}

export function DoctorsPanel() {
  const { doctors, addDoctor, updateDoctor, deleteDoctor } = useData()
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

  function openEdit(doctor: Doctor) {
    setEditingId(doctor.id)
    setForm({
      firstName: doctor.firstName,
      lastName: doctor.lastName,
      specialization: doctor.specialization,
      email: doctor.email,
      phone: doctor.phone,
    })
    setFormOpen(true)
  }

  function openDelete(id: string) {
    setDeletingId(id)
    setDeleteOpen(true)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.firstName || !form.lastName || !form.specialization) {
      toast.error("Please fill in all required fields.")
      return
    }
    if (editingId) {
      updateDoctor(editingId, form)
      toast.success("Doctor updated successfully.")
    } else {
      addDoctor(form)
      toast.success("Doctor created successfully.")
    }
    setFormOpen(false)
  }

  function handleDelete() {
    if (deletingId) {
      deleteDoctor(deletingId)
      toast.success("Doctor deleted successfully.")
    }
    setDeleteOpen(false)
    setDeletingId(null)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Doctors</h2>
          <p className="text-sm text-muted-foreground">
            Manage the clinic&apos;s doctors and their specializations.
          </p>
        </div>
        <Button onClick={openCreate} className="bg-[#0D9488] hover:bg-[#0F766E] text-[#F0FDFA]">
          <Plus className="mr-2 h-4 w-4" />
          Add Doctor
        </Button>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40">
              <TableHead>Name</TableHead>
              <TableHead>Specialization</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {doctors.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-24 text-center text-muted-foreground"
                >
                  No doctors found. Add one to get started.
                </TableCell>
              </TableRow>
            ) : (
              doctors.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell className="font-medium">
                    Dr. {doc.firstName} {doc.lastName}
                  </TableCell>
                  <TableCell>{doc.specialization}</TableCell>
                  <TableCell>{doc.email}</TableCell>
                  <TableCell>{doc.phone}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEdit(doc)}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span className="sr-only">Edit</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-destructive hover:text-destructive bg-transparent"
                        onClick={() => openDelete(doc.id)}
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
              {editingId ? "Edit Doctor" : "Add New Doctor"}
            </DialogTitle>
            <DialogDescription>
              {editingId
                ? "Update the doctor's information below."
                : "Fill in the details to add a new doctor."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="doc-first">First Name *</Label>
                <Input
                  id="doc-first"
                  value={form.firstName}
                  onChange={(e) =>
                    setForm({ ...form, firstName: e.target.value })
                  }
                  placeholder="Sarah"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="doc-last">Last Name *</Label>
                <Input
                  id="doc-last"
                  value={form.lastName}
                  onChange={(e) =>
                    setForm({ ...form, lastName: e.target.value })
                  }
                  placeholder="Chen"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="doc-spec">Specialization *</Label>
              <Input
                id="doc-spec"
                value={form.specialization}
                onChange={(e) =>
                  setForm({ ...form, specialization: e.target.value })
                }
                placeholder="Cardiology"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="doc-email">Email</Label>
              <Input
                id="doc-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="doctor@clinic.com"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="doc-phone">Phone</Label>
              <Input
                id="doc-phone"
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
                {editingId ? "Save Changes" : "Create Doctor"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Doctor</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this doctor? This will also remove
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
