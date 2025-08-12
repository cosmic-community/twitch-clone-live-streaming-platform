import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { formatViewerCount, getOptimizedImageUrl, truncateText } from '@/lib/utils';
import type { Game } from '@/types';

interface GameCardProps {
  game: Game;
}

export default function GameCard({ game }: GameCardProps) {
  const coverArt = game.metadata.cover_art;
  const viewerCount = game.metadata.current_viewers;
  
  return (
    <Link href={`/games/${game.slug}`} className="group">
      <div className="stream-card">
        {/* Cover art */}
        <div className="relative aspect-[3/4] bg-gray-800">
          {coverArt && (
            <img
              src={getOptimizedImageUrl(coverArt.imgix_url, 300, 400)}
              alt={game.metadata.game_name}
              className="w-full h-full object-cover"
            />
          )}
          
          {/* Viewer count overlay */}
          {viewerCount && (
            <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {formatViewerCount(viewerCount)} viewers
            </div>
          )}
        </div>
        
        {/* Game info */}
        <div className="p-3 space-y-1">
          <h3 className="font-medium text-white group-hover:text-twitch-primary transition-colors line-clamp-1">
            {game.metadata.game_name}
          </h3>
          
          {game.metadata.genre && (
            <Badge variant="secondary" className="text-xs">
              {game.metadata.genre.value}
            </Badge>
          )}
          
          {game.metadata.description && (
            <p className="text-xs text-gray-400 line-clamp-2 mt-1">
              {truncateText(game.metadata.description, 80)}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}