import { getGames, getStreams } from '@/lib/cosmic';
import GameCard from '@/components/GameCard';
import StreamCard from '@/components/StreamCard';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Browse - Twitch Clone',
  description: 'Browse games and discover new streams on Twitch Clone',
};

export default async function BrowsePage() {
  const [games, streams] = await Promise.all([
    getGames(12),
    getStreams(8)
  ]);

  return (
    <div className="p-6 space-y-8">
      {/* Page header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Browse</h1>
        <p className="text-gray-400">Discover games and streams</p>
      </div>

      {/* Categories */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Categories</h2>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">All</Button>
            <Button variant="ghost" size="sm">Games</Button>
            <Button variant="ghost" size="sm">IRL</Button>
            <Button variant="ghost" size="sm">Music</Button>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Recent broadcasts */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Recent Broadcasts</h2>
          <Button variant="ghost" size="sm">View all</Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {streams.map((stream) => (
            <StreamCard key={stream.id} stream={stream} />
          ))}
        </div>
      </section>
    </div>
  );
}