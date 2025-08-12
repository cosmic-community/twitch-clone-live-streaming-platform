// Base Cosmic object interface
interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Streamer interface
interface Streamer extends CosmicObject {
  type: 'streamers';
  metadata: {
    display_name: string;
    bio?: string;
    profile_image?: {
      url: string;
      imgix_url: string;
    };
    banner_image?: {
      url: string;
      imgix_url: string;
    };
    follower_count?: number;
    is_live?: boolean;
    stream_category?: {
      key: StreamCategoryKey;
      value: string;
    };
    social_links?: {
      twitter?: string;
      youtube?: string;
      instagram?: string;
    };
    team?: Team;
  };
}

// Stream interface
interface Stream extends CosmicObject {
  type: 'streams';
  metadata: {
    stream_title: string;
    streamer: Streamer;
    game?: Game;
    thumbnail?: {
      url: string;
      imgix_url: string;
    };
    viewer_count?: number;
    stream_tags?: string[];
    is_live?: boolean;
    duration_hours?: number;
  };
}

// Game interface
interface Game extends CosmicObject {
  type: 'games';
  metadata: {
    game_name: string;
    description?: string;
    cover_art?: {
      url: string;
      imgix_url: string;
    };
    genre?: {
      key: GameGenreKey;
      value: string;
    };
    release_date?: string;
    current_viewers?: number;
  };
}

// Team interface
interface Team extends CosmicObject {
  type: 'teams';
  metadata: {
    team_name: string;
    description?: string;
    logo?: {
      url: string;
      imgix_url: string;
    };
    banner?: {
      url: string;
      imgix_url: string;
    };
    website?: string;
    founded_date?: string;
  };
}

// Type literals for select-dropdown values
type StreamCategoryKey = 'gaming' | 'just_chatting' | 'music' | 'creative';
type GameGenreKey = 'fps' | 'moba' | 'rpg' | 'strategy' | 'sports' | 'racing';

// API response types
interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit?: number;
  skip?: number;
}

// Type guards for runtime type checking
function isStreamer(obj: CosmicObject): obj is Streamer {
  return obj.type === 'streamers';
}

function isStream(obj: CosmicObject): obj is Stream {
  return obj.type === 'streams';
}

function isGame(obj: CosmicObject): obj is Game {
  return obj.type === 'games';
}

function isTeam(obj: CosmicObject): obj is Team {
  return obj.type === 'teams';
}

// Utility types
type CreateStreamData = Omit<Stream, 'id' | 'created_at' | 'modified_at'>;
type UpdateStreamData = Partial<CreateStreamData>;

export type {
  CosmicObject,
  Streamer,
  Stream,
  Game,
  Team,
  StreamCategoryKey,
  GameGenreKey,
  CosmicResponse,
  CreateStreamData,
  UpdateStreamData
};

export {
  isStreamer,
  isStream,
  isGame,
  isTeam
};