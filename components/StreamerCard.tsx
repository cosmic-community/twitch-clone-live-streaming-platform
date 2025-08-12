import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { formatFollowerCount, getOptimizedImageUrl, truncateText } from '@/lib/utils';
import type { Streamer } from '@/types';

interface StreamerCardProps {
  streamer: Streamer;
}

export default function StreamerCard({ streamer }: StreamerCardProps) {
  const isLive = streamer.metadata.is_live;
  const profileImage = streamer.metadata.profile_image;
  const team = streamer.metadata.team;
  
  return (
    <Link href={`/streamers/${streamer.slug}`} className="group">
      <div className="stream-card p-4">
        {/* Profile section */}
        <div className="flex items-center space-x-3 mb-3">
          <div className="relative">
            {profileImage && (
              <img
                src={getOptimizedImageUrl(profileImage.imgix_url, 80)}
                alt={streamer.metadata.display_name}
                className="w-12 h-12 rounded-full object-cover"
              />
            )}
            
            {/* Live indicator */}
            {isLive && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-twitch-darker rounded-full"></div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-white group-hover:text-twitch-primary transition-colors">
              {streamer.metadata.display_name}
            </h3>
            <p className="text-sm text-gray-400">
              {formatFollowerCount(streamer.metadata.follower_count)}
            </p>
          </div>
          
          {isLive && (
            <Badge variant="live" className="text-xs">
              LIVE
            </Badge>
          )}
        </div>
        
        {/* Bio */}
        {streamer.metadata.bio && (
          <p className="text-sm text-gray-300 mb-3 line-clamp-2">
            {truncateText(streamer.metadata.bio, 100)}
          </p>
        )}
        
        {/* Additional info */}
        <div className="flex items-center justify-between text-xs text-gray-400">
          {streamer.metadata.stream_category && (
            <span>{streamer.metadata.stream_category.value}</span>
          )}
          
          {team && (
            <span className="text-twitch-primary">
              {team.metadata.team_name}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}