import { Outlet, NavLink, Navigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, User, Settings, LifeBuoy, Bell, Heart, ChevronRight } from 'lucide-react';
import { useAuth } from '../../lib/auth';
import { LoadingSpinner } from '../../components/ui/Skeleton';

export function DashboardLayout() {
  const { user, profile, loading } = useAuth();

  if (loading) return <LoadingSpinner size="lg" />;
  if (!user) return <Navigate to="/signin" replace />;

  const links = [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/dashboard/orders', label: 'Orders', icon: ShoppingBag },
    { to: '/dashboard/profile', label: 'Profile', icon: User },
    { to: '/dashboard/settings', label: 'Settings', icon: Settings },
    { to: '/dashboard/tickets', label: 'Support', icon: LifeBuoy },
    { to: '/dashboard/notifications', label: 'Notifications', icon: Bell },
    { to: '/dashboard/wishlist', label: 'Wishlist', icon: Heart },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid lg:grid-cols-[260px_1fr] gap-6">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="glass-card p-5 relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-40 h-40 bg-neon-blue/10 rounded-full blur-[60px]" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-5 pb-5 border-b border-white/10">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white font-semibold text-lg shadow-glow-blue">
                    {profile?.display_name?.charAt(0).toUpperCase() ?? user.email?.charAt(0).toUpperCase()}
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-neon-green border-2 border-ink-800" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{profile?.display_name ?? user.email}</p>
                  <p className="text-xs text-slate-500 capitalize flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-green" />
                    {profile?.role ?? 'Member'}
                  </p>
                </div>
              </div>
              <nav className="flex lg:flex-col gap-1.5 overflow-x-auto scrollbar-hide">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                        isActive
                          ? 'bg-neon-blue/15 text-white border border-neon-blue/30 shadow-glow-blue'
                          : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                      }`
                    }
                  >
                    <link.icon className="w-4 h-4 flex-shrink-0" />
                    <span className="flex-1">{link.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity hidden lg:block" />
                  </NavLink>
                ))}
              </nav>
            </div>
          </div>
        </aside>

        <div className="min-w-0 animate-fade-in">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
