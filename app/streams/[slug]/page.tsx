// app/streams/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { cosmic } from '@/lib/cosmic';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatViewerCount, formatFollowerCount, getOptimizedImageUrl } from '@/lib/utils';
import { ExternalLink, Heart, Share2, Users } from 'lucide-react';
import type { Stream } from '@/types';

async function getStream(slug: string): Promise<Stream | null> {
  try {
    const response = await cosmic.objects
      .findOne({ 
        type: 'streams',
        slug 
      })
      .depth(1);
    
    return response.object as Stream;
  } catch (error) {
    return null;
  }
}

async function Page({ params }: { params: Promise<{ slug: string }> }) {
  // In Next.js 15+, params are now Promises and MUST be awaited
  const { slug } = await params;
  const stream = await getStream(slug);
  
  if (!stream) {
    notFound();
  }

  const streamer = stream.metadata.streamer;
  const game = stream.metadata.game;
  const isLive = stream.metadata.is_live;
  
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Stream player placeholder */}
          <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
            {stream.metadata.thumbnail ? (
              <img
                src={getOptimizedImageUrl(stream.metadata.thumbnail.imgix_url, 1200, 675)}
                alt={stream.metadata.stream_title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">
                <p>Stream Player</p>
              </div>
            )}
            
            {/* Live overlay */}
            {isLive && (
              <div className="absolute top-4 left-4">
                <Badge variant="live" className="text-sm font-bold">
                  LIVE
                </Badge>
              </div>
            )}
            
            {/* Viewer count */}
            {stream.metadata.viewer_count && (
              <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded">
                <Users className="inline-block w-4 h-4 mr-1" />
                {formatViewerCount(stream.metadata.viewer_count)}
              </div>
            )}
          </div>
          
          {/* Stream info */}
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-white">
                  {stream.metadata.stream_title}
                </h1>
                
                <div className="flex items-center space-x-4 text-gray-400">
                  {game && (
                    <span>Playing {game.metadata.game_name}</span>
                  )}
                  {stream.metadata.viewer_count && (
                    <span>
                      {formatViewerCount(stream.metadata.viewer_count)} viewers
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="icon">
                  <Heart className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>
            
            {/* Tags */}
            {stream.metadata.stream_tags && stream.metadata.stream_tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {stream.metadata.stream_tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Streamer info */}
          {streamer && (
            <div className="bg-twitch-darker rounded-lg p-4 space-y-4">
              <div className="flex items-center space-x-3">
                {streamer.metadata.profile_image && (
                  <img
                    src={getOptimizedImageUrl(streamer.metadata.profile_image.imgix_url, 60)}
                    alt={streamer.metadata.display_name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                )}
                
                <div className="flex-1">
                  <h3 className="font-semibold text-white">
                    {streamer.metadata.display_name}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {formatFollowerCount(streamer.metadata.follower_count)}
                  </p>
                </div>
                
                <Button variant="twitch" size="sm">
                  Follow
                </Button>
              </div>
              
              {streamer.metadata.bio && (
                <p className="text-sm text-gray-300 leading-relaxed">
                  {streamer.metadata.bio}
                </p>
              )}
              
              {/* Social links */}
              {streamer.metadata.social_links && (
                <div className="flex space-x-2">
                  {Object.entries(streamer.metadata.social_links).map(([platform, url]) => (
                    url && (
                      <Button
                        key={platform}
                        variant="outline"
                        size="sm"
                        asChild
                      >
                        <a href={url as string} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-1" />
                          {platform}
                        </a>
                      </Button>
                    )
                  ))}
                </div>
              )}
              
              {/* Team info */}
              {streamer.metadata.team && (
                <div className="pt-4 border-t border-gray-700">
                  <p className="text-xs text-gray-400 mb-1">Team</p>
                  <p className="text-sm text-twitch-primary">
                    {streamer.metadata.team.metadata.team_name}
                  </p>
                </div>
              )}
            </div>
          )}
          
          {/* Game info */}
          {game && (
            <div className="bg-twitch-darker rounded-lg p-4 space-y-3">
              <h4 className="font-semibold text-white">Game</h4>
              
              <div className="flex items-center space-x-3">
                {game.metadata.cover_art && (
                  <img
                    src={getOptimizedImageUrl(game.metadata.cover_art.imgix_url, 60, 80)}
                    alt={game.metadata.game_name}
                    className="w-12 h-16 rounded object-cover"
                  />
                )}
                
                <div className="flex-1">
                  <h5 className="font-medium text-white">
                    {game.metadata.game_name}
                  </h5>
                  {game.metadata.genre && (
                    <p className="text-xs text-gray-400">
                      {game.metadata.genre.value}
                    </p>
                  )}
                  {game.metadata.current_viewers && (
                    <p className="text-xs text-gray-400">
                      {formatViewerCount(game.metadata.current_viewers)} viewers
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Page;