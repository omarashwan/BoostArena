import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Gamepad2, LayoutDashboard, LogOut, User, ChevronDown, Shield, Zap } from 'lucide-react';
import { useAuth } from '../../lib/auth';

export function Navbar() {
  const { user, profile, isAdmin, signOut } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/games', label: 'Games' },
    { to: '/faq', label: 'FAQ' },
    { to: '/support', label: 'Support' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink-950/80 backdrop-blur-2xl border-b border-white/10 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue via-neon-cyan to-neon-purple flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-glow-blue">
                <Gamepad2 className="w-5 h-5 text-white" />
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple blur-md opacity-50 group-hover:opacity-80 transition-opacity -z-10" />
            </div>
            <span className="font-display font-bold text-lg text-white tracking-tight">
              Boost<span className="text-gradient">Arena</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link ${location.pathname === link.to ? 'active text-white' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {user ? (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/dashboard/notifications" className="relative btn-ghost p-2.5 rounded-xl hover:bg-white/5">
                  <Zap className="w-5 h-5" />
                </Link>
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/5 transition-all duration-200"
                  >
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white text-sm font-semibold shadow-glow-blue">
                      {profile?.display_name?.charAt(0).toUpperCase() ?? 'U'}
                    </div>
                    <span className="text-sm text-slate-200 font-medium max-w-[100px] truncate">
                      {profile?.display_name ?? 'User'}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {profileOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                      <div className="absolute right-0 top-full mt-2 w-56 glass-strong p-2 animate-slide-down z-50">
                        <div className="px-3 py-2.5 border-b border-white/10 mb-1">
                          <p className="text-sm font-medium text-white truncate">{profile?.email}</p>
                          <p className="text-xs text-slate-500 capitalize">{profile?.role}</p>
                        </div>
                        {[
                          { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
                          { to: '/dashboard/profile', icon: User, label: 'Profile' },
                          ...(isAdmin ? [{ to: '/admin', icon: Shield, label: 'Admin Panel' }] : []),
                        ].map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-all duration-200"
                          >
                            <item.icon className="w-4 h-4" /> {item.label}
                          </Link>
                        ))}
                        <div className="my-1 border-t border-white/10" />
                        <button
                          onClick={() => { signOut(); navigate('/'); }}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-neon-red hover:bg-neon-red/10 transition-all duration-200"
                        >
                          <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/signin" className="btn-ghost">Sign In</Link>
                <Link to="/signup" className="btn-primary text-sm">Get Started</Link>
              </div>
            )}

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-slate-300 hover:text-white transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-white/10 animate-slide-down">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to} className="px-4 py-3 rounded-lg text-slate-300 hover:bg-white/5 hover:text-white transition-all">
                  {link.label}
                </Link>
              ))}
              {user ? (
                <>
                  <Link to="/dashboard" className="px-4 py-3 rounded-lg text-slate-300 hover:bg-white/5 hover:text-white transition-all">Dashboard</Link>
                  {isAdmin && <Link to="/admin" className="px-4 py-3 rounded-lg text-slate-300 hover:bg-white/5 hover:text-white transition-all">Admin Panel</Link>}
                  <button onClick={() => { signOut(); navigate('/'); }} className="px-4 py-3 rounded-lg text-neon-red hover:bg-neon-red/10 text-left transition-all">Sign Out</button>
                </>
              ) : (
                <>
                  <Link to="/signin" className="px-4 py-3 rounded-lg text-slate-300 hover:bg-white/5 hover:text-white transition-all">Sign In</Link>
                  <Link to="/signup" className="btn-primary mx-4 my-2">Get Started</Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
