import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { formatViewerCount, getOptimizedImageUrl, truncateText } from '@/lib/utils';
import type { Stream } from '@/types';

interface StreamCardProps {
  stream: Stream;
  showGame?: boolean;
}

export default function StreamCard({ stream, showGame = true }: StreamCardProps) {
  const streamer = stream.metadata.streamer;
  const game = stream.metadata.game;
  const thumbnail = stream.metadata.thumbnail;
  const isLive = stream.metadata.is_live;
  
  return (
    <Link href={`/streams/${stream.slug}`} className="group">
      <div className="stream-card">
        {/* Thumbnail */}
        <div className="relative aspect-video bg-gray-800">
          {thumbnail && (
            <img
              src={getOptimizedImageUrl(thumbnail.imgix_url, 400, 225)}
              alt={stream.metadata.stream_title}
              className="w-full h-full object-cover"
            />
          )}
          
          {/* Live badge */}
          {isLive && (
            <div className="absolute top-2 left-2">
              <Badge variant="live" className="text-xs font-bold">
                LIVE
              </Badge>
            </div>
          )}
          
          {/* Viewer count */}
          {stream.metadata.viewer_count && (
            <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {formatViewerCount(stream.metadata.viewer_count)} viewers
            </div>
          )}
          
          {/* Duration for non-live streams */}
          {!isLive && stream.metadata.duration_hours && (
            <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {stream.metadata.duration_hours}h
            </div>
          )}
        </div>
        
        {/* Content */}
        <div className="p-3 space-y-2">
          {/* Streamer info */}
          <div className="flex items-start space-x-2">
            {streamer?.metadata.profile_image && (
              <img
                src={getOptimizedImageUrl(streamer.metadata.profile_image.imgix_url, 40)}
                alt={streamer.metadata.display_name}
                className="w-8 h-8 rounded-full object-cover"
              />
            )}
            
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-white group-hover:text-twitch-primary transition-colors line-clamp-2">
                {truncateText(stream.metadata.stream_title, 50)}
              </h3>
              
              {streamer && (
                <p className="text-sm text-gray-400 hover:text-gray-300">
                  {streamer.metadata.display_name}
                </p>
              )}
              
              {showGame && game && (
                <p className="text-xs text-gray-500">
                  {game.metadata.game_name}
                </p>
              )}
            </div>
          </div>
          
          {/* Tags */}
          {stream.metadata.stream_tags && stream.metadata.stream_tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {stream.metadata.stream_tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs text-gray-400 border-gray-600">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}