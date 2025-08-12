import { createBucketClient } from '@cosmicjs/sdk';
import type { Streamer, Stream, Game, Team, CosmicResponse } from '@/types';

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
  apiEnvironment: 'staging'
});

// Simple error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch live streams
export async function getLiveStreams(limit: number = 10): Promise<Stream[]> {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'streams',
        'metadata.is_live': true 
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
      .limit(limit);
    
    return response.objects as Stream[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch live streams');
  }
}

// Fetch all streams
export async function getStreams(limit: number = 20): Promise<Stream[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'streams' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
      .limit(limit);
    
    return response.objects as Stream[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch streams');
  }
}

// Fetch streamer by slug
export async function getStreamer(slug: string): Promise<Streamer | null> {
  try {
    const response = await cosmic.objects
      .findOne({ 
        type: 'streamers',
        slug 
      })
      .depth(1);
    
    const streamer = response.object as Streamer;
    
    if (!streamer) {
      return null;
    }
    
    return streamer;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch streamer');
  }
}

// Fetch all streamers
export async function getStreamers(limit: number = 20): Promise<Streamer[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'streamers' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
      .limit(limit);
    
    return response.objects as Streamer[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch streamers');
  }
}

// Fetch game by slug
export async function getGame(slug: string): Promise<Game | null> {
  try {
    const response = await cosmic.objects
      .findOne({ 
        type: 'games',
        slug 
      })
      .depth(1);
    
    const game = response.object as Game;
    
    if (!game) {
      return null;
    }
    
    return game;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch game');
  }
}

// Fetch all games
export async function getGames(limit: number = 20): Promise<Game[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'games' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
      .limit(limit);
    
    return response.objects as Game[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch games');
  }
}

// Fetch streams by game
export async function getStreamsByGame(gameId: string, limit: number = 10): Promise<Stream[]> {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'streams',
        'metadata.game': gameId 
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
      .limit(limit);
    
    return response.objects as Stream[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch streams by game');
  }
}

// Fetch all teams
export async function getTeams(limit: number = 20): Promise<Team[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'teams' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
      .limit(limit);
    
    return response.objects as Team[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch teams');
  }
}

// Fetch team by slug
export async function getTeam(slug: string): Promise<Team | null> {
  try {
    const response = await cosmic.objects
      .findOne({ 
        type: 'teams',
        slug 
      })
      .depth(1);
    
    const team = response.object as Team;
    
    if (!team) {
      return null;
    }
    
    return team;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch team');
  }
}

// Search functionality
export async function searchContent(query: string, limit: number = 10) {
  try {
    // Handle search for streamers
    let streamersResult;
    try {
      streamersResult = await cosmic.objects
        .find({ 
          type: 'streamers',
          $or: [
            { title: { $regex: query, $options: 'i' } },
            { 'metadata.display_name': { $regex: query, $options: 'i' } }
          ]
        })
        .limit(limit);
    } catch (error) {
      streamersResult = { objects: [] };
    }

    // Handle search for streams
    let streamsResult;
    try {
      streamsResult = await cosmic.objects
        .find({ 
          type: 'streams',
          $or: [
            { title: { $regex: query, $options: 'i' } },
            { 'metadata.stream_title': { $regex: query, $options: 'i' } }
          ]
        })
        .depth(1)
        .limit(limit);
    } catch (error) {
      streamsResult = { objects: [] };
    }

    // Handle search for games
    let gamesResult;
    try {
      gamesResult = await cosmic.objects
        .find({ 
          type: 'games',
          $or: [
            { title: { $regex: query, $options: 'i' } },
            { 'metadata.game_name': { $regex: query, $options: 'i' } }
          ]
        })
        .limit(limit);
    } catch (error) {
      gamesResult = { objects: [] };
    }

    return {
      streamers: streamersResult.objects as Streamer[],
      streams: streamsResult.objects as Stream[],
      games: gamesResult.objects as Game[]
    };
  } catch (error) {
    console.error('Search error:', error);
    return {
      streamers: [],
      streams: [],
      games: []
    };
  }
}