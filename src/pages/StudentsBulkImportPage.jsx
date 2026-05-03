import { useCallback, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import AdminShell from '../components/AdminShell'
import { useStudentsStore } from '../store/studentsStore'
import { downloadStudentsImportTemplate } from '../utils/studentsImportTemplate'

function StudentsBulkImportPage() {
  const { importStudents } = useStudentsStore()
  const fileInputRef = useRef(null)
  const [dragActive, setDragActive] = useState(false)
  const [status, setStatus] = useState('')

  const runImport = useCallback(
    async (file) => {
      if (!file) return
      const ext = file.name.split('.').pop()?.toLowerCase()
      if (!['xlsx', 'xls', 'csv'].includes(ext || '')) {
        setStatus('Only .xlsx, .xls, or .csv files are allowed.')
        return
      }
      setStatus('Importing...')
      const result = await importStudents(file)
      if (!result.ok) {
        setStatus(result.message || 'Import failed.')
        return
      }
      const { created = 0, updated = 0, failed = [] } = result.summary || {}
      setStatus(
        `Done: ${created} created, ${updated} updated${
          failed.length ? `, ${failed.length} failed (row ${failed[0].row}: ${failed[0].error})` : ''
        }.`,
      )
    },
    [importStudents],
  )

  const onFileChange = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    await runImport(file)
  }

  const onDrop = async (e) => {
    e.preventDefault()
    setDragActive(false)
    const file = e.dataTransfer.files?.[0]
    await runImport(file)
  }

  return (
    <AdminShell>
      <div className="mb-6">
        <Link to="/students" className="text-secondary text-label-md hover:underline">
          ← Back to Students
        </Link>
      </div>

      <div className="mb-8">
        <h2 className="text-display-xl text-on-surface mb-2">Bulk import students</h2>
        <p className="text-body-md text-on-surface-variant max-w-3xl">
          Download the Excel template, fill one row per student, then upload the file. The first sheet
          is read. Required columns are shown below; you can also use common aliases like{' '}
          <span className="font-mono text-on-surface">Admission Number</span>,{' '}
          <span className="font-mono text-on-surface">roll_no</span>, or{' '}
          <span className="font-mono text-on-surface">enrollment_no</span> for the admission field.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="bg-white rounded-xl border border-outline-variant p-6">
          <p className="text-label-sm text-secondary font-semibold mb-2">Step 1</p>
          <h3 className="text-headline-md text-on-surface mb-4">Download template</h3>

          <div className="overflow-x-auto rounded-lg border border-outline-variant mb-4">
            <table className="w-full text-left text-body-sm">
              <thead className="bg-surface-container-low text-on-surface-variant text-label-xs uppercase">
                <tr>
                  <th className="px-3 py-2 border-b border-outline-variant">A · adm_no</th>
                  <th className="px-3 py-2 border-b border-outline-variant">B · full_name</th>
                  <th className="px-3 py-2 border-b border-outline-variant">C · dob</th>
                  <th className="px-3 py-2 border-b border-outline-variant">D · phone</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant text-on-surface">
                <tr>
                  <td className="px-3 py-2">ADM-1001</td>
                  <td className="px-3 py-2">Rahul Sharma</td>
                  <td className="px-3 py-2">15/08/2010</td>
                  <td className="px-3 py-2">+91 9876543210</td>
                </tr>
                <tr>
                  <td className="px-3 py-2">ADM-1002</td>
                  <td className="px-3 py-2">Priya Mehta</td>
                  <td className="px-3 py-2">03/01/2011</td>
                  <td className="px-3 py-2">9876543211</td>
                </tr>
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={() => downloadStudentsImportTemplate()}
            className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-white rounded-lg text-label-md hover:bg-secondary/90 transition-colors"
          >
            <span className="material-symbols-outlined text-base">download</span>
            Download template (.xlsx)
          </button>
        </section>

        <section className="bg-white rounded-xl border border-outline-variant p-6">
          <p className="text-label-sm text-secondary font-semibold mb-2">Step 2</p>
          <h3 className="text-headline-md text-on-surface mb-4">Upload filled sheet</h3>

          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            className="hidden"
            onChange={onFileChange}
          />

          <button
            type="button"
            onDragEnter={() => setDragActive(true)}
            onDragLeave={() => setDragActive(false)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`w-full min-h-[220px] rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-3 px-6 text-center transition-colors ${
              dragActive
                ? 'border-secondary bg-secondary/5'
                : 'border-outline-variant hover:border-secondary/60 hover:bg-slate-50'
            }`}
          >
            <span className="material-symbols-outlined text-4xl text-on-surface-variant">upload_file</span>
            <p className="text-body-md text-on-surface">
              Drag and drop your Excel file here, or click to select
            </p>
            <p className="text-body-sm text-on-surface-variant">Accepted: .xlsx, .xls, .csv</p>
          </button>

          {status && (
            <p className="mt-4 p-3 rounded-lg bg-surface-container-low border border-outline-variant text-body-sm text-on-surface-variant">
              {status}
            </p>
          )}
        </section>
      </div>
    </AdminShell>
  )
}

export default StudentsBulkImportPage
