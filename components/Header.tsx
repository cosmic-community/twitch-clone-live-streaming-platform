import Link from 'next/link';
import { Search, Menu, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Header() {
  return (
    <header className="header-nav sticky top-0 z-50 h-12 px-4">
      <div className="flex items-center justify-between h-full">
        {/* Left section */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-4 w-4" />
          </Button>
          
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-twitch-primary p-2 rounded">
              <svg viewBox="0 0 40 40" className="w-6 h-6 fill-white">
                <path d="M8 0L0 8v24h8v8l8-8h6l10-10V0H8zm24 18l-6 6h-6l-6 6v-6h-6V6h24v12z"/>
                <path d="M26 8v8h-4V8h4zm-8 0v8h-4V8h4z"/>
              </svg>
            </div>
            <span className="font-bold text-lg hidden sm:block">Twitch Clone</span>
          </Link>
        </div>

        {/* Center - Search */}
        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search for streams, streamers, or games..."
              className="bg-twitch-gray border-gray-600 text-white placeholder-gray-400 pr-10"
            />
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute right-0 top-0 h-full text-gray-400 hover:text-white"
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-2">
          <Button variant="twitch" size="sm" className="hidden sm:inline-flex">
            Log In
          </Button>
          <Button variant="outline" size="sm" className="hidden sm:inline-flex">
            Sign Up
          </Button>
          <Button variant="ghost" size="icon">
            <User className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}