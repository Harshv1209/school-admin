import { useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

const navItems = [
  { label: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
  { label: 'Students', icon: 'group', path: '/students' },
  { label: 'Complaints', icon: 'assignment', path: '#' },
  { label: 'New Entry', icon: 'add_circle', path: '#' },
  { label: 'Analytics', icon: 'bar_chart', path: '#' },
  { label: 'Settings', icon: 'settings', path: '#' },
]

function AdminShell({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const admin = useAuthStore((s) => s.admin)
  const logout = useAuthStore((s) => s.logout)

  const onLogout = () => {
    logout()
    navigate('/login')
  }

  const handleNav = (path) => (e) => {
    e.preventDefault()
    if (path !== '#') navigate(path)
  }

  return (
    <div className="min-h-screen bg-background text-on-background">
      <header className="bg-white antialiased border-b border-slate-200 flex justify-between items-center h-16 px-6 w-full sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <span className="text-xl font-bold tracking-tight text-slate-900">EduResolve</span>
        </div>
        <div className="flex-1 max-w-xl mx-8 hidden md:block">
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input
              type="text"
              placeholder="Search cases, students, or staff..."
              className="w-full bg-slate-50 border-none rounded-lg py-2 pl-10 pr-4 focus:ring-2 focus:ring-secondary text-body-sm"
            />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-slate-50 rounded-full relative">
            <span className="material-symbols-outlined text-slate-600">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
          </button>
          <button className="p-2 hover:bg-slate-50 rounded-full">
            <span className="material-symbols-outlined text-slate-600">help</span>
          </button>
          <div className="h-8 w-8 rounded-full bg-secondary text-white flex items-center justify-center font-semibold">
            {(admin?.schoolName || 'A').charAt(0).toUpperCase()}
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="bg-slate-50 text-slate-900 text-sm w-64 border-r border-slate-200 hidden lg:flex flex-col fixed left-0 top-16 bottom-0 py-4 z-40">
          <div className="px-6 mb-8">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 rounded bg-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-lg">school</span>
              </div>
              <h1 className="text-lg font-black text-slate-900">EduResolve Admin</h1>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              {admin?.schoolName || 'Management Portal'}
            </p>
          </div>
          <nav className="flex-1 space-y-1 px-2">
            {navItems.map((item) => {
              const active =
                item.path !== '#' &&
                (location.pathname === item.path || location.pathname.startsWith(`${item.path}/`))
              return (
                <a
                  key={item.label}
                  href={item.path}
                  onClick={handleNav(item.path)}
                  className={
                    active
                      ? 'flex items-center gap-3 px-4 py-3 bg-white text-secondary shadow-sm rounded-lg mx-2 transition-all'
                      : 'flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-100 mx-2 rounded-lg transition-all hover:text-slate-900'
                  }
                >
                  <span className="material-symbols-outlined">{item.icon}</span>
                  <span className={active ? 'font-semibold' : 'font-medium'}>{item.label}</span>
                </a>
              )
            })}
          </nav>
          <div className="px-4 mt-auto mb-4">
            <button className="w-full bg-error text-white py-3 rounded-xl flex items-center justify-center gap-2 font-semibold shadow-lg shadow-error/20 active:scale-95 transition-all">
              <span className="material-symbols-outlined">campaign</span>
              Emergency Alert
            </button>
          </div>
          <div className="border-t border-slate-200 pt-4 space-y-1 px-2">
            <a href="#" className="flex items-center gap-3 px-4 py-2 text-slate-600 hover:bg-slate-100 mx-2 rounded-lg">
              <span className="material-symbols-outlined">contact_support</span>
              <span>Support</span>
            </a>
            <button
              type="button"
              onClick={onLogout}
              className="w-full text-left flex items-center gap-3 px-4 py-2 text-slate-600 hover:bg-slate-100 mx-2 rounded-lg"
            >
              <span className="material-symbols-outlined">logout</span>
              <span>Logout</span>
            </button>
          </div>
        </aside>

        <main className="flex-1 lg:ml-64 p-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  )
}

export default AdminShell
