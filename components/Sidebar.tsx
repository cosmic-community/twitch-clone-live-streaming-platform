import Link from 'next/link';
import { Home, Users, Gamepad2, Trophy, Heart, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className }: SidebarProps) {
  const navigationItems = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: Users, label: 'Following', href: '/following' },
    { icon: Gamepad2, label: 'Browse', href: '/browse' },
    { icon: Trophy, label: 'Esports', href: '/esports' },
  ];

  const quickLinks = [
    { icon: Heart, label: 'Recommended Channels', href: '/recommended' },
    { icon: Clock, label: 'Recent Broadcasts', href: '/recent' },
  ];

  return (
    <aside className={cn("sidebar-nav w-60 h-screen overflow-y-auto", className)}>
      <div className="p-4 space-y-6">
        {/* Main Navigation */}
        <nav>
          <ul className="space-y-1">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <Link 
                  href={item.href}
                  className="flex items-center space-x-3 px-3 py-2 rounded hover:bg-twitch-gray text-gray-300 hover:text-white transition-colors"
                >
                  <item.icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Followed Channels */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
            Followed Channels
          </h3>
          <div className="space-y-1 text-sm">
            <div className="px-3 py-2 text-gray-500">
              Sign in to see channels you follow
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
            Quick Links
          </h3>
          <ul className="space-y-1">
            {quickLinks.map((item) => (
              <li key={item.href}>
                <Link 
                  href={item.href}
                  className="flex items-center space-x-3 px-3 py-2 rounded hover:bg-twitch-gray text-gray-300 hover:text-white text-sm transition-colors"
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}