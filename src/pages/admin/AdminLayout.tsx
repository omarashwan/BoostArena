import { Outlet, NavLink, Navigate } from 'react-router-dom';
import { LayoutDashboard, Users, Gamepad2, Wrench, Ticket, FileText, Mail, History, Shield } from 'lucide-react';
import { useAuth } from '../../lib/auth';
import { LoadingSpinner } from '../../components/ui/Skeleton';

export function AdminLayout() {
  const { user, profile, isAdmin, loading } = useAuth();

  if (loading) return <LoadingSpinner size="lg" />;
  if (!user || !isAdmin) return <Navigate to="/signin" replace />;

  const links = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/admin/users', label: 'Users', icon: Users },
    { to: '/admin/games', label: 'Games', icon: Gamepad2 },
    { to: '/admin/services', label: 'Services', icon: Wrench },
    { to: '/admin/coupons', label: 'Coupons', icon: Ticket },
    { to: '/admin/content', label: 'Content', icon: FileText },
    { to: '/admin/messages', label: 'Messages', icon: Mail },
    { to: '/admin/logs', label: 'Activity Logs', icon: History },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 mb-6">
        <Shield className="w-6 h-6 text-neon-purple" />
        <h1 className="text-xl font-display font-bold text-white">Admin Panel</h1>
        <span className="badge bg-neon-purple/20 text-neon-purple">{profile?.display_name}</span>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-6">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="glass-card p-3">
            <nav className="flex lg:flex-col gap-1 overflow-x-auto scrollbar-hide">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-neon-purple/20 text-white'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  <link.icon className="w-4 h-4 flex-shrink-0" />
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </aside>

        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
