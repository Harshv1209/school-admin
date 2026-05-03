import AdminShell from '../components/AdminShell'
import { useAuthStore } from '../store/authStore'

const stats = [
  { label: 'Total Complaints', value: '1,248', delta: '+12%', icon: 'assignment', tone: 'secondary' },
  { label: 'Resolution Rate', value: '94.2%', delta: '+5.4%', icon: 'check_circle', tone: 'highest' },
  { label: 'Avg Response Time', value: '4.8 hrs', delta: '-2.1h', icon: 'timer', tone: 'tertiary' },
  { label: 'Unresolved High Priority', value: '12', delta: 'Critical', icon: 'priority_high', tone: 'error' },
]

const toneClasses = {
  secondary: 'bg-secondary-container text-on-secondary-container',
  highest: 'bg-surface-container-highest text-secondary',
  tertiary: 'bg-tertiary-container text-tertiary-fixed-dim',
  error: 'bg-error-container text-error',
}

const days = [
  { d: 'MON', a: 60, b: 80 },
  { d: 'TUE', a: 80, b: 70 },
  { d: 'WED', a: 45, b: 90 },
  { d: 'THU', a: 95, b: 65 },
  { d: 'FRI', a: 70, b: 85 },
  { d: 'SAT', a: 30, b: 40 },
  { d: 'SUN', a: 25, b: 30 },
]

function DashboardPage() {
  const admin = useAuthStore((s) => s.admin)

  return (
    <AdminShell>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-display-xl text-on-surface mb-2">Institutional Overview</h2>
          <p className="text-body-md text-on-surface-variant">
            Welcome back{admin?.schoolName ? `, ${admin.schoolName}` : ''}. Here is your complaint resolution pulse for today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-surface-container rounded-lg p-1">
            <button className="px-4 py-1.5 bg-white shadow-sm rounded-md text-label-md text-on-surface">Daily</button>
            <button className="px-4 py-1.5 text-label-md text-on-surface-variant">Weekly</button>
            <button className="px-4 py-1.5 text-label-md text-on-surface-variant">Monthly</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white p-6 rounded-xl border border-outline-variant hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <span className={`p-2 rounded-lg material-symbols-outlined ${toneClasses[s.tone]}`}>{s.icon}</span>
              <span className={`font-semibold text-label-sm ${s.tone === 'tertiary' ? 'text-error' : s.tone === 'error' ? 'text-on-surface-variant' : 'text-secondary'}`}>{s.delta}</span>
            </div>
            <h3 className="text-on-surface-variant text-label-md uppercase tracking-wider mb-1">{s.label}</h3>
            <p className="text-headline-lg text-on-surface">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 bg-white rounded-xl border border-outline-variant p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-headline-md text-on-surface">Complaint Volume Trends</h3>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 text-label-sm text-on-surface-variant">
                <span className="w-3 h-3 rounded-full bg-secondary"></span> Resolved
              </span>
              <span className="flex items-center gap-1.5 text-label-sm text-on-surface-variant">
                <span className="w-3 h-3 rounded-full bg-surface-container-highest"></span> Incoming
              </span>
            </div>
          </div>
          <div className="flex-1 min-h-[250px] relative mt-4 flex items-end justify-between gap-2 px-4">
            {days.map((day) => (
              <div key={day.d} className="w-full bg-surface-container-low rounded-t-lg relative group" style={{ height: `${day.a}%` }}>
                <div className="absolute bottom-0 left-0 w-full bg-secondary rounded-t-lg transition-all" style={{ height: `${day.b}%` }} />
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-on-surface-variant">{day.d}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-outline-variant p-6">
          <h3 className="text-headline-md text-on-surface mb-6">Top Categories</h3>
          <div className="space-y-6">
            {[
              { label: 'Academic Performance', pct: 42, bar: 'bg-secondary' },
              { label: 'Facility Maintenance', pct: 28, bar: 'bg-teal-400' },
              { label: 'Staff Conduct', pct: 15, bar: 'bg-primary-container' },
              { label: 'Student Behavior', pct: 10, bar: 'bg-surface-dim' },
            ].map((c) => (
              <div key={c.label}>
                <div className="flex justify-between text-label-md mb-2">
                  <span className="text-on-surface">{c.label}</span>
                  <span className="text-on-surface-variant">{c.pct}%</span>
                </div>
                <div className="w-full bg-surface-container rounded-full h-2 overflow-hidden">
                  <div className={`${c.bar} h-full rounded-full`} style={{ width: `${c.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  )
}

export default DashboardPage
