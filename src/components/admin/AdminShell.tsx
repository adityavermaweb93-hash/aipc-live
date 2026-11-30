import React, { useState, useEffect, useMemo } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  LayoutDashboard,
  Activity,
  Zap,
  Globe,
  Home,
  Sparkles,
  Info,
  BookOpen,
  Layers,
  Megaphone,
  MousePointerClick,
  FileText,
  Phone,
  Archive,
  CalendarDays,
  Calendar,
  Mic,
  Clock,
  ListOrdered,
  MapPin,
  BedDouble,
  Tag,
  Users,
  UserPlus,
  Contact,
  CreditCard,
  AlertCircle,
  Download,
  Image as ImageIcon,
  Images,
  UserSquare,
  Award,
  FolderOpen,
  Handshake,
  MessageSquare,
  HelpCircle,
  Mail,
  Bell,
  Settings,
  UserCog,
  Shield,
  Sliders,
  Wallet,
  History,
  ChevronRight,
  ChevronDown,
  Search,
  ExternalLink,
  LogOut,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  Save,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Eye,
  Lock,
} from 'lucide-react';
import type { AdminUserSession } from '@/lib/session';
import {
  ADMIN_NAV_CATEGORIES,
  findNavMatch,
  getAllNavItems,
  checkRoleAccess,
  normalizeAdminPath,
} from '@/lib/adminNav';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Activity,
  Zap,
  Globe,
  Home,
  Sparkles,
  Info,
  BookOpen,
  Layers,
  Megaphone,
  MousePointerClick,
  FileText,
  Phone,
  Archive,
  CalendarDays,
  Calendar,
  Mic,
  Clock,
  ListOrdered,
  MapPin,
  BedDouble,
  Tag,
  Users,
  UserPlus,
  Contact,
  CreditCard,
  AlertCircle,
  Download,
  Image: ImageIcon,
  Images,
  UserSquare,
  Award,
  FolderOpen,
  Handshake,
  MessageSquare,
  HelpCircle,
  Mail,
  Bell,
  Settings,
  UserCog,
  Shield,
  Sliders,
  Wallet,
  History,
};

function RenderIcon({ name, className = 'w-4 h-4' }: { name: string; className?: string }) {
  const IconComp = ICON_MAP[name] || FileText;
  return <IconComp className={className} />;
}

interface AdminShellProps {
  currentUser: AdminUserSession;
  currentPath: string;
  accessDenied?: boolean;
  isDirty?: boolean;
  isSaving?: boolean;
  showSaveControls?: boolean;
  previewHref?: string;
  onSave?: () => void;
  onCancel?: () => void;
  toast?: { type: 'success' | 'error'; message: string } | null;
  children: React.ReactNode;
}

const EXPANDED_STORAGE_KEY = 'aipc_admin_expanded_v1';

export default function AdminShell({
  currentUser,
  currentPath,
  accessDenied = false,
  isDirty = false,
  isSaving = false,
  showSaveControls = false,
  previewHref,
  onSave,
  onCancel,
  toast,
  children,
}: AdminShellProps) {
  const router = useRouter();
  const normalizedPath = normalizeAdminPath(currentPath || router.asPath);
  const navMatch = useMemo(() => findNavMatch(normalizedPath), [normalizedPath]);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() => ({
    [navMatch.category.id]: true,
    ...(navMatch.subGroup ? { [`${navMatch.category.id}:${navMatch.subGroup.id}`]: true } : {}),
  }));

  // Load persisted expanded state and ensure active parent category & subgroup stay expanded
  useEffect(() => {
    try {
      const saved = localStorage.getItem(EXPANDED_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : {};
      setExpandedGroups((prev) => ({
        ...parsed,
        ...prev,
        [navMatch.category.id]: true,
        ...(navMatch.subGroup ? { [`${navMatch.category.id}:${navMatch.subGroup.id}`]: true } : {}),
      }));
    } catch {
      setExpandedGroups((prev) => ({
        ...prev,
        [navMatch.category.id]: true,
        ...(navMatch.subGroup ? { [`${navMatch.category.id}:${navMatch.subGroup.id}`]: true } : {}),
      }));
    }
  }, [navMatch.category.id, navMatch.subGroup?.id]);

  const toggleGroup = (key: string) => {
    setExpandedGroups((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem(EXPANDED_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  const searchableItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const all = getAllNavItems().filter((it) => checkRoleAccess(currentUser.role, it.requiredRole));
    if (!q) return [];
    return all
      .filter(
        (it) =>
          it.label.toLowerCase().includes(q) ||
          it.description.toLowerCase().includes(q) ||
          it.href.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [searchQuery, currentUser.role]);

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex flex-col h-full bg-[#171717] text-[#F5F1E8] select-none">
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-white/10 shrink-0">
        <Link href="/admin" className="flex items-center gap-3 overflow-hidden">
          <img
            src="/assets/AIPC-White-1.png"
            alt="AIPC"
            className="h-7 w-auto object-contain shrink-0"
          />
          {(!sidebarCollapsed || isMobile) && (
            <div className="leading-tight">
              <span className="block text-xs font-semibold tracking-[0.18em] uppercase text-[#A58A61]">
                CMS
              </span>
              <span className="block text-[10px] text-white/50 truncate">Admin Portal</span>
            </div>
          )}
        </Link>
        {isMobile && (
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="p-1.5 text-white/70 hover:text-white"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Sidebar Scroll Area */}
      <nav className="flex-1 overflow-y-auto py-4 px-2.5 space-y-1.5" aria-label="Admin Sidebar">
        {ADMIN_NAV_CATEGORIES.filter((cat) =>
          checkRoleAccess(currentUser.role, cat.requiredRole)
        ).map((cat) => {
          const isCatExpanded = !!expandedGroups[cat.id];
          const isCatActive = navMatch.category.id === cat.id;

          if (sidebarCollapsed && !isMobile) {
            const firstHref =
              cat.items?.[0]?.href || cat.subGroups?.[0]?.items?.[0]?.href || '/admin';
            return (
              <Link
                key={cat.id}
                href={firstHref}
                title={cat.label}
                className={`flex items-center justify-center h-10 rounded-md transition-colors ${
                  isCatActive
                    ? 'bg-[#A58A61] text-[#171717]'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <RenderIcon name={cat.iconName} className="w-4 h-4" />
              </Link>
            );
          }

          return (
            <div key={cat.id} className="space-y-0.5">
              {/* Category Toggle Button */}
              <button
                type="button"
                onClick={() => toggleGroup(cat.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold tracking-wide transition-colors ${
                  isCatActive
                    ? 'text-[#A58A61] bg-white/[0.06]'
                    : 'text-white/80 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <RenderIcon
                    name={cat.iconName}
                    className={`w-4 h-4 shrink-0 ${
                      isCatActive ? 'text-[#A58A61]' : 'text-white/55'
                    }`}
                  />
                  <span className="truncate">{cat.label}</span>
                </span>
                {isCatExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5 text-white/40 shrink-0" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-white/40 shrink-0" />
                )}
              </button>

              {/* Expanded Direct Items */}
              {isCatExpanded && cat.items && (
                <div className="pl-3 space-y-0.5 border-l border-white/10 ml-4 my-1">
                  {cat.items
                    .filter((item) => checkRoleAccess(currentUser.role, item.requiredRole))
                    .map((item) => {
                      const isActive = normalizedPath === item.href;
                      return (
                        <Link
                          key={item.id}
                          href={item.href}
                          onClick={() => isMobile && setMobileMenuOpen(false)}
                          className={`flex items-center gap-2.5 px-3 py-1.5 rounded-md text-[12px] transition-colors ${
                            isActive
                              ? 'bg-[#A58A61] text-[#171717] font-semibold'
                              : 'text-white/70 hover:text-white hover:bg-white/[0.06]'
                          }`}
                        >
                          <RenderIcon
                            name={item.iconName}
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isActive ? 'text-[#171717]' : 'text-white/45'
                            }`}
                          />
                          <span className="truncate">{item.label}</span>
                        </Link>
                      );
                    })}
                </div>
              )}

              {/* Expanded SubGroups (e.g. Website Management -> Homepage / Other Pages) */}
              {isCatExpanded && cat.subGroups && (
                <div className="pl-2.5 space-y-1 border-l border-white/10 ml-4 my-1">
                  {cat.subGroups.map((sg) => {
                    const sgKey = `${cat.id}:${sg.id}`;
                    const isSgExpanded = !!expandedGroups[sgKey];
                    const isSgActive = navMatch.subGroup?.id === sg.id && isCatActive;

                    return (
                      <div key={sg.id}>
                        <button
                          type="button"
                          onClick={() => toggleGroup(sgKey)}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-[12px] font-medium transition-colors ${
                            isSgActive
                              ? 'text-[#F5F1E8] bg-white/[0.06]'
                              : 'text-white/70 hover:text-white hover:bg-white/[0.05]'
                          }`}
                        >
                          <span className="flex items-center gap-2 truncate">
                            <RenderIcon
                              name={sg.iconName}
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isSgActive ? 'text-[#A58A61]' : 'text-white/45'
                              }`}
                            />
                            <span className="truncate">{sg.label}</span>
                          </span>
                          {isSgExpanded ? (
                            <ChevronDown className="w-3 h-3 text-white/40 shrink-0" />
                          ) : (
                            <ChevronRight className="w-3 h-3 text-white/40 shrink-0" />
                          )}
                        </button>

                        {isSgExpanded && (
                          <div className="pl-2.5 space-y-0.5 border-l border-white/10 ml-3 my-1">
                            {sg.items
                              .filter((item) => checkRoleAccess(currentUser.role, item.requiredRole))
                              .map((item) => {
                                const isActive = normalizedPath === item.href;
                                return (
                                  <Link
                                    key={item.id}
                                    href={item.href}
                                    onClick={() => isMobile && setMobileMenuOpen(false)}
                                    className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] transition-colors ${
                                      isActive
                                        ? 'bg-[#A58A61] text-[#171717] font-semibold'
                                        : 'text-white/65 hover:text-white hover:bg-white/[0.06]'
                                    }`}
                                  >
                                    <RenderIcon
                                      name={item.iconName}
                                      className={`w-3.5 h-3.5 shrink-0 ${
                                        isActive ? 'text-[#171717]' : 'text-white/45'
                                      }`}
                                    />
                                    <span className="truncate">{item.label}</span>
                                  </Link>
                                );
                              })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom User Summary */}
      {(!sidebarCollapsed || isMobile) && (
        <div className="p-3 border-t border-white/10 bg-black/25 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">{currentUser.name}</p>
              <p className="text-[10px] uppercase tracking-wider text-[#A58A61] truncate">
                {currentUser.role.replace(/_/g, ' ')}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Sign Out"
              className="p-1.5 text-white/60 hover:text-white hover:bg-white/10 rounded transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      <Head>
        <title>{`${navMatch.item.label} | AIPC Admin CMS`}</title>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </Head>

      <div className="min-h-screen bg-[#F8F7F4] text-[#171717] flex">
        {/* Desktop Fixed Collapsible Sidebar */}
        <aside
          className={`hidden lg:block fixed top-0 left-0 bottom-0 z-40 transition-all duration-300 ${
            sidebarCollapsed ? 'w-16' : 'w-72'
          }`}
        >
          {renderSidebarContent(false)}
        </aside>

        {/* Mobile Drawer Overlay */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative w-72 max-w-[85vw] h-full z-10 shadow-2xl">
              {renderSidebarContent(true)}
            </aside>
          </div>
        )}

        {/* Right Main Column */}
        <div
          className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
            sidebarCollapsed ? 'lg:pl-16' : 'lg:pl-72'
          }`}
        >
          {/* Top Navigation Bar */}
          <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#171717]/10 px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 -ml-1 text-[#171717] hover:bg-[#F5F1E8] rounded-md"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setSidebarCollapsed((c) => !c)}
                className="hidden lg:inline-flex p-2 -ml-1 text-[#171717]/70 hover:text-[#171717] hover:bg-[#F5F1E8] rounded-md transition-colors"
                aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                {sidebarCollapsed ? (
                  <PanelLeftOpen className="w-4 h-4" />
                ) : (
                  <PanelLeftClose className="w-4 h-4" />
                )}
              </button>

              {/* Breadcrumbs */}
              <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-xs min-w-0">
                {navMatch.breadcrumbs.map((crumb, idx) => {
                  const isLast = idx === navMatch.breadcrumbs.length - 1;
                  return (
                    <React.Fragment key={idx}>
                      {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#171717]/30 shrink-0" />}
                      {crumb.href && !isLast ? (
                        <Link
                          href={crumb.href}
                          className="text-[#171717]/60 hover:text-[#171717] transition-colors truncate"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span
                          className={`truncate ${
                            isLast ? 'font-semibold text-[#171717]' : 'text-[#171717]/60'
                          }`}
                        >
                          {crumb.label}
                        </span>
                      )}
                    </React.Fragment>
                  );
                })}
              </nav>
            </div>

            {/* Search + Quick Actions */}
            <div className="flex items-center gap-3">
              {/* Quick Search */}
              <div className="relative hidden md:block w-64">
                <Search className="w-3.5 h-3.5 text-[#171717]/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Jump to section..."
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#F8F7F4] border border-[#171717]/12 rounded-md focus:outline-none focus:border-[#A58A61]"
                />
                {searchFocused && searchableItems.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-[#171717]/15 rounded-md shadow-xl overflow-hidden z-50">
                    {searchableItems.map((it) => (
                      <Link
                        key={it.id}
                        href={it.href}
                        onClick={() => setSearchQuery('')}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs hover:bg-[#F5F1E8] transition-colors border-b border-[#171717]/5 last:border-b-0"
                      >
                        <RenderIcon name={it.iconName} className="w-3.5 h-3.5 text-[#A58A61]" />
                        <div className="min-w-0">
                          <div className="font-semibold text-[#171717] truncate">{it.label}</div>
                          <div className="text-[10px] text-[#171717]/50 truncate">{it.href}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <a
                href={`/?t=${Date.now()}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#171717]/15 hover:border-[#A58A61] rounded-md text-[#171717] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#A58A61]" />
                <span className="hidden sm:inline">View Site</span>
              </a>

              <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-[#171717]/10">
                <div className="text-right leading-tight">
                  <div className="text-xs font-semibold text-[#171717]">{currentUser.name}</div>
                  <div className="text-[10px] text-[#A58A61] font-medium">
                    {currentUser.role.replace(/_/g, ' ')}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Logout"
                  className="p-2 text-[#171717]/60 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          {/* Toast Notification */}
          {toast && (
            <div className="fixed bottom-5 right-5 z-50 max-w-sm">
              <div
                className={`flex items-center gap-2.5 px-4 py-3 rounded-md shadow-xl border text-xs font-medium ${
                  toast.type === 'success'
                    ? 'bg-[#171717] text-white border-[#A58A61]'
                    : 'bg-red-600 text-white border-red-700'
                }`}
              >
                {toast.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#A58A61] shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-white shrink-0" />
                )}
                <span>{toast.message}</span>
              </div>
            </div>
          )}

          {/* Main Content Area */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
            {/* Page Heading + Action Controls */}
            <div className="mb-6 pb-5 border-b border-[#171717]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight">
                  {navMatch.item.label}
                </h1>
                <p className="text-xs sm:text-sm text-[#171717]/65 mt-1">
                  {navMatch.item.description}
                </p>
              </div>

              {showSaveControls && !accessDenied && (
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {previewHref && (
                    <a
                      href={previewHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white border border-[#171717]/15 hover:border-[#A58A61] rounded-md text-[#171717] transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#A58A61]" />
                      <span>Preview</span>
                    </a>
                  )}

                  {onCancel && (
                    <button
                      type="button"
                      onClick={onCancel}
                      disabled={!isDirty || isSaving}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white border border-[#171717]/15 hover:bg-gray-50 disabled:opacity-45 rounded-md text-[#171717] transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Cancel</span>
                    </button>
                  )}

                  {onSave && (
                    <button
                      type="button"
                      onClick={onSave}
                      disabled={isSaving}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#171717] hover:bg-[#A58A61] text-white hover:text-[#171717] rounded-md transition-colors disabled:opacity-60 shadow-sm"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
                      {isDirty && !isSaving && (
                        <span className="w-2 h-2 rounded-full bg-[#A58A61]" />
                      )}
                    </button>
                  )}
                </div>
              )}
            </div>

            {accessDenied ? (
              <div className="bg-white border border-[#171717]/10 rounded-lg p-10 text-center max-w-lg mx-auto my-8">
                <div className="w-12 h-12 rounded-full bg-[#F5F1E8] text-[#A58A61] flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-xl font-semibold text-[#171717] mb-2">
                  Permission Required
                </h2>
                <p className="text-sm text-[#171717]/70 mb-6">
                  Your account role (<strong>{currentUser.role.replace(/_/g, ' ')}</strong>) does not have permission to access{' '}
                  <strong>{navMatch.item.label}</strong>.
                </p>
                <Link
                  href="/admin"
                  className="inline-block px-5 py-2.5 bg-[#171717] text-white text-xs font-semibold uppercase tracking-wider rounded-md"
                >
                  Return to Dashboard
                </Link>
              </div>
            ) : (
              children
            )}
          </main>
        </div>
      </div>
    </>
  );
}
