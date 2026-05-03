import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AdminShell from '../components/AdminShell'
import { useStudentsStore } from '../store/studentsStore'

const emptyForm = { admissionNumber: '', name: '', dob: '', phoneNumber: '' }

const validate = ({ admissionNumber, name, dob, phoneNumber }) => {
  if (!admissionNumber.trim()) return 'Admission number is required.'
  if (!name.trim()) return 'Name is required.'
  if (!dob) return 'Date of birth is required.'
  if (new Date(dob).getTime() >= Date.now()) return 'Date of birth must be in the past.'
  const digits = phoneNumber.replace(/[^\d]/g, '')
  if (digits.length < 10 || digits.length > 15) return 'Phone number must be 10-15 digits.'
  return ''
}

const formatDate = (value) => {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return ''
  return d.toISOString().slice(0, 10)
}

function StudentsPage() {
  const {
    students,
    loading,
    error,
    fetchStudents,
    createStudent,
    updateStudent,
    deleteStudent,
  } = useStudentsStore()

  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [formError, setFormError] = useState('')
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    fetchStudents()
  }, [fetchStudents])

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    const err = validate(form)
    if (err) return setFormError(err)
    setFormError('')
    const result = editingId
      ? await updateStudent(editingId, form)
      : await createStudent(form)
    if (!result.ok) return setFormError(result.message)
    setForm(emptyForm)
    setEditingId(null)
    setShowForm(false)
  }

  const onEdit = (student) => {
    setEditingId(student.id)
    setForm({
      admissionNumber: student.admissionNumber,
      name: student.name,
      dob: formatDate(student.dob),
      phoneNumber: student.phoneNumber,
    })
    setShowForm(true)
    setFormError('')
  }

  const onCancelEdit = () => {
    setEditingId(null)
    setForm(emptyForm)
    setFormError('')
    setShowForm(false)
  }

  const onDelete = async (id) => {
    if (!window.confirm('Delete this student?')) return
    const result = await deleteStudent(id)
    if (!result.ok) alert(result.message)
  }

  return (
    <AdminShell>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-display-xl text-on-surface mb-2">Students</h2>
          <p className="text-body-md text-on-surface-variant">
            Manage student records — add, edit, delete, or bulk import from xlsx/csv (adm_no, full_name,
            dob, phone).
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/students/bulk-import"
            className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-lg text-label-md hover:bg-slate-50 transition-colors bg-white"
          >
            <span className="material-symbols-outlined text-sm">upload_file</span> Bulk import
          </Link>
          <button
            type="button"
            onClick={() => {
              setEditingId(null)
              setForm(emptyForm)
              setFormError('')
              setShowForm((s) => !s)
            }}
            className="flex items-center gap-2 px-4 py-2 bg-secondary text-white rounded-lg text-label-md hover:bg-secondary/90 transition-colors"
          >
            <span className="material-symbols-outlined text-sm">add</span> Add Student
          </button>
        </div>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl border border-outline-variant p-6 mb-8">
          <h3 className="text-headline-md text-on-surface mb-4">
            {editingId ? 'Edit Student' : 'Add Student'}
          </h3>
          <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <label className="grid gap-1 text-label-md text-on-surface-variant">
              Admission Number
              <input
                name="admissionNumber"
                value={form.admissionNumber}
                onChange={onChange}
                placeholder="ADM-001"
                className="px-3 py-2 border border-outline-variant rounded-lg bg-surface text-body-sm text-on-surface focus:ring-2 focus:ring-secondary"
              />
            </label>
            <label className="grid gap-1 text-label-md text-on-surface-variant">
              Name
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Full Name"
                className="px-3 py-2 border border-outline-variant rounded-lg bg-surface text-body-sm text-on-surface focus:ring-2 focus:ring-secondary"
              />
            </label>
            <label className="grid gap-1 text-label-md text-on-surface-variant">
              Date of Birth
              <input
                name="dob"
                type="date"
                value={form.dob}
                onChange={onChange}
                className="px-3 py-2 border border-outline-variant rounded-lg bg-surface text-body-sm text-on-surface focus:ring-2 focus:ring-secondary"
              />
            </label>
            <label className="grid gap-1 text-label-md text-on-surface-variant">
              Phone Number
              <input
                name="phoneNumber"
                value={form.phoneNumber}
                onChange={onChange}
                placeholder="+91-9876543210"
                className="px-3 py-2 border border-outline-variant rounded-lg bg-surface text-body-sm text-on-surface focus:ring-2 focus:ring-secondary"
              />
            </label>
            <div className="md:col-span-4 flex items-center gap-3">
              <button
                type="submit"
                className="px-5 py-2 bg-secondary text-white rounded-lg text-label-md hover:bg-secondary/90 transition-colors"
              >
                {editingId ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={onCancelEdit}
                className="px-5 py-2 border border-outline-variant rounded-lg text-label-md hover:bg-slate-50"
              >
                Cancel
              </button>
              {formError && <span className="text-error text-body-sm">{formError}</span>}
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl border border-outline-variant overflow-hidden">
        <div className="p-6 border-b border-outline-variant flex items-center justify-between">
          <h3 className="text-headline-md text-on-surface">All Students</h3>
          <span className="text-label-sm text-on-surface-variant">
            {students.length} record{students.length === 1 ? '' : 's'}
          </span>
        </div>

        {loading && <p className="p-6 text-on-surface-variant">Loading...</p>}
        {error && <p className="p-6 text-error">{error}</p>}
        {!loading && students.length === 0 && (
          <p className="p-6 text-on-surface-variant">No students yet. Add one or import a file.</p>
        )}

        {students.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant text-label-sm uppercase tracking-wider">
                  <th className="px-6 py-4">Admission #</th>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Date of Birth</th>
                  <th className="px-6 py-4">Phone</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {students.map((s, i) => (
                  <tr
                    key={s.id}
                    className={i % 2 ? 'bg-slate-50/50 hover:bg-slate-50 transition-colors' : 'hover:bg-slate-50 transition-colors'}
                  >
                    <td className="px-6 py-4 text-body-sm font-semibold text-on-surface">
                      {s.admissionNumber}
                    </td>
                    <td className="px-6 py-4 text-body-sm text-on-surface">{s.name}</td>
                    <td className="px-6 py-4 text-body-sm text-on-surface-variant">
                      {formatDate(s.dob)}
                    </td>
                    <td className="px-6 py-4 text-body-sm text-on-surface-variant">{s.phoneNumber}</td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onEdit(s)}
                          className="text-secondary hover:underline text-label-md"
                        >
                          Edit
                        </button>
                        <span className="text-outline-variant">|</span>
                        <button
                          type="button"
                          onClick={() => onDelete(s.id)}
                          className="text-error hover:underline text-label-md"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  )
}

export default StudentsPage
