import { getLiveStreams, getGames, getStreamers } from '@/lib/cosmic';
import StreamCard from '@/components/StreamCard';
import GameCard from '@/components/GameCard';
import StreamerCard from '@/components/StreamerCard';

export default async function HomePage() {
  const [liveStreams, games, streamers] = await Promise.all([
    getLiveStreams(8),
    getGames(6),
    getStreamers(6)
  ]);

  return (
    <div className="p-6 space-y-8">
      {/* Hero section with live streams */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Live Channels</h1>
          <span className="text-twitch-primary text-sm">
            {liveStreams.length} streamers live
          </span>
        </div>
        
        {liveStreams.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {liveStreams.map((stream) => (
              <StreamCard key={stream.id} stream={stream} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-400">
            <p>No live streams at the moment</p>
            <p className="text-sm mt-2">Check back later for live content!</p>
          </div>
        )}
      </section>

      {/* Browse Games section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Browse Games</h2>
          <a href="/browse" className="text-twitch-primary hover:underline text-sm">
            View all
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Recommended streamers */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Recommended Streamers</h2>
          <a href="/streamers" className="text-twitch-primary hover:underline text-sm">
            View all
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {streamers.map((streamer) => (
            <StreamerCard key={streamer.id} streamer={streamer} />
          ))}
        </div>
      </section>
    </div>
  );
}