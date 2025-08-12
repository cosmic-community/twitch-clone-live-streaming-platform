import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-6xl font-bold text-twitch-primary">404</h1>
          <h2 className="text-2xl font-semibold text-white">Page Not Found</h2>
          <p className="text-gray-400 max-w-md mx-auto">
            Sorry, we couldn't find the page you're looking for. 
            The stream might have ended or the URL might be incorrect.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild variant="twitch">
            <Link href="/">
              <Home className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </Button>
          
          <Button asChild variant="outline">
            <Link href="/browse">
              Browse Games
            </Link>
          </Button>
        </div>
        
        <div className="text-sm text-gray-500">
          <p>Looking for something specific?</p>
          <p>Try searching from the header or browse our categories.</p>
        </div>
      </div>
    </div>
  );
}