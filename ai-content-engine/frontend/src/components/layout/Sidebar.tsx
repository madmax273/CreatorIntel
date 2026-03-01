import { LayoutDashboard, TrendingUp, Bookmark, Settings, Mail } from 'lucide-react';
import Link from 'next/link';

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-zinc-950 border-r border-zinc-800/50 p-6 flex flex-col z-20 hidden md:flex">
      <div className="flex items-center gap-3 mb-12">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold shadow-[0_0_15px_rgba(79,70,229,0.5)]">
          CI
        </div>
        <span className="text-white font-bold text-lg tracking-tight">CreatorIntel</span>
      </div>

      <nav className="flex-1 space-y-2">
        <NavItem href="/" icon={<TrendingUp />} label="Trending" active />
        <NavItem href="/dashboard" icon={<LayoutDashboard />} label="Dashboard" />
        <NavItem href="/saved" icon={<Bookmark />} label="Saved Drafts" />
        <NavItem href="/settings" icon={<Settings />} label="Settings" />
      </nav>

      <div className="mt-auto pt-6 border-t border-zinc-800/50">
        <div className="bg-zinc-900 rounded-xl p-4 text-sm border border-zinc-800">
          <div className="flex items-center gap-2 text-zinc-300 mb-2">
            <Mail className="w-4 h-4" />
            <span className="font-medium">Daily Digest</span>
          </div>
          <p className="text-zinc-500 text-xs mb-3">Your summary will trigger at 9 AM EST.</p>
          <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 w-3/4 shadow-[0_0_10px_rgba(79,70,229,1)]"></div>
          </div>
        </div>
      </div>
    </aside>
  );
}

function NavItem({ href, icon, label, active = false }: { href: string; icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <Link href={href} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'}`}>
      <span className="w-5 h-5">{icon}</span>
      <span className="font-medium">{label}</span>
    </Link>
  );
}
