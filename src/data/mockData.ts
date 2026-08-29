// ─── Domain types ────────────────────────────────────────────────────────────

export interface Track {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  album: string;
  albumId: string;
  durationSecs: number;
  bpm: number;
  genre: string;
  playCount: number;
  liked: boolean;
}

export interface Review {
  id: string;
  username: string;
  userAvatar: string;
  rating: number;  // 1–5
  text: string;
  likeCount: number;
  likedByMe: boolean;
  createdAt: string;
}

export interface Artist {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  country: string;
  followed: boolean;
  albumIds: string[];
  trackIds: string[];
}

export interface Album {
  id: string;
  title: string;
  cover: string;
  releaseYear: number;
  type: 'album'|'single'|'EP';
  artistId: string;
  trackIds: string[];
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  cover: string;
  isPublic: boolean;
  ownerId: string;
  trackIds: string[];
  followerCount: number;
  followedByMe: boolean;
}

export interface Participant {
  id: string;
  username: string;
  avatar: string;
  role: 'host'|'co-host'|'listener';
}

export interface QueueItem {
  trackId: string;
  addedBy: string;  // username
}

export interface Room {
  id: string;
  title: string;
  description: string;
  hostId: string;
  participants: Participant[];
  currentTrackId: string|null;
  queue: QueueItem[];
  listenerCount: number;
  maxCapacity: number;
  isPublic: boolean;
  keepVotes: number;
  skipVotes: number;
  myVote: 'keep'|'skip'|null;
}

export interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  text: string;
  timestamp: string;  // e.g. "2:34 PM"
}

export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  memberSince: string;
  followerCount: number;
  followingCount: number;
  playlistIds: string[];
  likedTrackIds: string[];
  followedPlaylistIds: string[];
}

// ─── Tracks
// ───────────────────────────────────────────────────────────────────

export const TRACKS: Track[] = [
  {
    id: 't1',
    title: 'Midnight City',
    artist: 'M83',
    artistId: 'a1',
    album: 'Hurry Up, We\'re Dreaming',
    albumId: 'al1',
    durationSecs: 244,
    bpm: 120,
    genre: 'Electronic',
    playCount: 8_200_000,
    liked: true,
  },
  {
    id: 't2',
    title: 'Wait',
    artist: 'M83',
    artistId: 'a1',
    album: 'Hurry Up, We\'re Dreaming',
    albumId: 'al1',
    durationSecs: 281,
    bpm: 95,
    genre: 'Electronic',
    playCount: 4_100_000,
    liked: false,
  },
  {
    id: 't3',
    title: 'Outro',
    artist: 'M83',
    artistId: 'a1',
    album: 'Hurry Up, We\'re Dreaming',
    albumId: 'al1',
    durationSecs: 519,
    bpm: 72,
    genre: 'Electronic',
    playCount: 3_400_000,
    liked: false,
  },
  {
    id: 't4',
    title: 'Intro',
    artist: 'The xx',
    artistId: 'a2',
    album: 'xx',
    albumId: 'al2',
    durationSecs: 127,
    bpm: 70,
    genre: 'Indie',
    playCount: 12_300_000,
    liked: true,
  },
  {
    id: 't5',
    title: 'Crystalised',
    artist: 'The xx',
    artistId: 'a2',
    album: 'xx',
    albumId: 'al2',
    durationSecs: 207,
    bpm: 82,
    genre: 'Indie',
    playCount: 6_700_000,
    liked: false,
  },
  {
    id: 't6',
    title: 'VCR',
    artist: 'The xx',
    artistId: 'a2',
    album: 'xx',
    albumId: 'al2',
    durationSecs: 196,
    bpm: 90,
    genre: 'Indie',
    playCount: 5_100_000,
    liked: false,
  },
  {
    id: 't7',
    title: 'HUMBLE.',
    artist: 'Kendrick Lamar',
    artistId: 'a3',
    album: 'DAMN.',
    albumId: 'al3',
    durationSecs: 177,
    bpm: 150,
    genre: 'Hip-Hop',
    playCount: 22_100_000,
    liked: true,
  },
  {
    id: 't8',
    title: 'DNA.',
    artist: 'Kendrick Lamar',
    artistId: 'a3',
    album: 'DAMN.',
    albumId: 'al3',
    durationSecs: 185,
    bpm: 140,
    genre: 'Hip-Hop',
    playCount: 18_400_000,
    liked: false,
  },
  {
    id: 't9',
    title: 'Do I Wanna Know?',
    artist: 'Arctic Monkeys',
    artistId: 'a4',
    album: 'AM',
    albumId: 'al4',
    durationSecs: 272,
    bpm: 85,
    genre: 'Rock',
    playCount: 25_600_000,
    liked: true,
  },
  {
    id: 't10',
    title: 'R U Mine?',
    artist: 'Arctic Monkeys',
    artistId: 'a4',
    album: 'AM',
    albumId: 'al4',
    durationSecs: 201,
    bpm: 105,
    genre: 'Rock',
    playCount: 19_300_000,
    liked: false,
  },
  {
    id: 't11',
    title: 'Why\'d You Only Call Me When You\'re High?',
    artist: 'Arctic Monkeys',
    artistId: 'a4',
    album: 'AM',
    albumId: 'al4',
    durationSecs: 203,
    bpm: 100,
    genre: 'Rock',
    playCount: 16_800_000,
    liked: false,
  },
  {
    id: 't12',
    title: 'Motion Sickness',
    artist: 'Phoebe Bridgers',
    artistId: 'a5',
    album: 'Stranger in the Alps',
    albumId: 'al5',
    durationSecs: 231,
    bpm: 108,
    genre: 'Indie Folk',
    playCount: 9_200_000,
    liked: true,
  },
];

// ─── Reviews (keyed by trackId)
// ───────────────────────────────────────────────

export const REVIEWS: Record<string, Review[]> = {
  t1: [
    {
      id: 'r1',
      username: 'jordan_p',
      userAvatar:
          'https://images.unsplash.com/photo-1494790108755-2616b612b829?w=80&h=80&fit=crop',
      rating: 5,
      text:
          'This track defined a whole era. The saxophone section at the end still gives me chills every single time.',
      likeCount: 42,
      likedByMe: false,
      createdAt: 'Jan 12, 2025',
    },
    {
      id: 'r2',
      username: 'sean_k',
      userAvatar:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop',
      rating: 4,
      text:
          'Genuinely one of the best electronic tracks ever made. Sounds just as fresh today as in 2011.',
      likeCount: 28,
      likedByMe: true,
      createdAt: 'Feb 3, 2025',
    },
    {
      id: 'r3',
      username: 'tanya_r',
      userAvatar:
          'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop',
      rating: 5,
      text:
          'Perfect late-night driving song. The build up is absolutely immaculate.',
      likeCount: 19,
      likedByMe: false,
      createdAt: 'Feb 18, 2025',
    },
  ],
  t7: [
    {
      id: 'r4',
      username: 'marcus_dj',
      userAvatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
      rating: 5,
      text:
          'Sit down. Be humble. Kendrick did not miss a single bar on this entire record.',
      likeCount: 67,
      likedByMe: false,
      createdAt: 'Mar 1, 2025',
    },
    {
      id: 'r5',
      username: 'jordan_p',
      userAvatar:
          'https://images.unsplash.com/photo-1494790108755-2616b612b829?w=80&h=80&fit=crop',
      rating: 5,
      text: 'The Mike WiLL beat is crazy. Video was iconic too.',
      likeCount: 33,
      likedByMe: false,
      createdAt: 'Mar 5, 2025',
    },
  ],
  t9: [
    {
      id: 'r6',
      username: 'sean_k',
      userAvatar:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop',
      rating: 5,
      text:
          'AM is their masterpiece and this is the defining track. That riff is unmistakable.',
      likeCount: 51,
      likedByMe: true,
      createdAt: 'Jan 28, 2025',
    },
    {
      id: 'r7',
      username: 'alex_c',
      userAvatar:
          'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop',
      rating: 4,
      text: 'One of the few songs I never skip. Slow-burn perfection.',
      likeCount: 24,
      likedByMe: false,
      createdAt: 'Feb 10, 2025',
    },
  ],
};

// ─── Artists
// ──────────────────────────────────────────────────────────────────

export const ARTISTS: Record<string, Artist> = {
  a1: {
    id: 'a1',
    name: 'M83',
    bio:
        'M83 is the solo project of French musician Anthony Gonzalez, known for cinematic, layered synth-pop that moves between intimate bedroom recordings and sweeping orchestral arrangements. Gonzalez began releasing music in 2001 and broke internationally with the double album Hurry Up, We\'re Dreaming in 2011.',
    avatar:
        'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=200&h=200&fit=crop',
    country: 'France',
    followed: true,
    albumIds: ['al1'],
    trackIds: ['t1', 't2', 't3'],
  },
  a2: {
    id: 'a2',
    name: 'The xx',
    bio:
        'The xx are a British indie pop band formed in London in 2005. The trio — Romy Madley Croft, Oliver Sim, and Jamie xx — are known for their minimal, emotionally charged sound built on understated guitar, bass, and electronics. Their self-titled debut album won the Mercury Prize in 2010.',
    avatar:
        'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop',
    country: 'United Kingdom',
    followed: false,
    albumIds: ['al2'],
    trackIds: ['t4', 't5', 't6'],
  },
  a3: {
    id: 'a3',
    name: 'Kendrick Lamar',
    bio:
        'Kendrick Lamar Duckworth is an American rapper from Compton, California. Widely regarded as one of the greatest rappers of all time, he has won multiple Grammy Awards and received the Pulitzer Prize for Music for his album DAMN. in 2018 — the first non-classical, non-jazz work to receive the award.',
    avatar:
        'https://images.unsplash.com/photo-1547149200-0abdfa3c2e9f?w=200&h=200&fit=crop',
    country: 'United States',
    followed: true,
    albumIds: ['al3'],
    trackIds: ['t7', 't8'],
  },
  a4: {
    id: 'a4',
    name: 'Arctic Monkeys',
    bio:
        'Arctic Monkeys are a British rock band formed in Sheffield in 2002. Fronted by Alex Turner, they are one of the UK\'s most successful rock exports of the 21st century. Their 2013 album AM marked a pivotal shift toward a darker, more blues-influenced sound and remains their most commercially successful record.',
    avatar:
        'https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=200&h=200&fit=crop',
    country: 'United Kingdom',
    followed: false,
    albumIds: ['al4'],
    trackIds: ['t9', 't10', 't11'],
  },
  a5: {
    id: 'a5',
    name: 'Phoebe Bridgers',
    bio:
        'Phoebe Bridgers is an American singer-songwriter from Pasadena, California. Her introspective, folk-influenced indie rock is characterised by confessional lyricism and detailed production. Her 2017 debut Stranger in the Alps established her as a defining voice of contemporary indie folk.',
    avatar:
        'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=200&h=200&fit=crop',
    country: 'United States',
    followed: false,
    albumIds: ['al5'],
    trackIds: ['t12'],
  },
};

// ─── Albums
// ───────────────────────────────────────────────────────────────────

export const ALBUMS: Record<string, Album> = {
  al1: {
    id: 'al1',
    title: 'Hurry Up, We\'re Dreaming',
    cover:
        'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=400&h=400&fit=crop',
    releaseYear: 2011,
    type: 'album',
    artistId: 'a1',
    trackIds: ['t1', 't2', 't3'],
  },
  al2: {
    id: 'al2',
    title: 'xx',
    cover:
        'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    releaseYear: 2009,
    type: 'album',
    artistId: 'a2',
    trackIds: ['t4', 't5', 't6'],
  },
  al3: {
    id: 'al3',
    title: 'DAMN.',
    cover:
        'https://images.unsplash.com/photo-1547149200-0abdfa3c2e9f?w=400&h=400&fit=crop',
    releaseYear: 2017,
    type: 'album',
    artistId: 'a3',
    trackIds: ['t7', 't8'],
  },
  al4: {
    id: 'al4',
    title: 'AM',
    cover:
        'https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=400&h=400&fit=crop',
    releaseYear: 2013,
    type: 'album',
    artistId: 'a4',
    trackIds: ['t9', 't10', 't11'],
  },
  al5: {
    id: 'al5',
    title: 'Stranger in the Alps',
    cover:
        'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=400&fit=crop',
    releaseYear: 2017,
    type: 'album',
    artistId: 'a5',
    trackIds: ['t12'],
  },
};

// ─── Playlists
// ────────────────────────────────────────────────────────────────

export const PLAYLISTS: Record<string, Playlist> = {
  pl1: {
    id: 'pl1',
    title: 'Late Night Drive',
    description: 'Windows down, city lights. The perfect soundtrack for 2am.',
    cover:
        'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=400&fit=crop',
    isPublic: true,
    ownerId: 'me',
    trackIds: ['t1', 't4', 't9', 't12', 't2'],
    followerCount: 84,
    followedByMe: false,
  },
  pl2: {
    id: 'pl2',
    title: 'Study Focus',
    description: 'Instrumental and minimal tracks for deep work sessions.',
    cover:
        'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop',
    isPublic: true,
    ownerId: 'me',
    trackIds: ['t4', 't3', 't6', 't2'],
    followerCount: 231,
    followedByMe: false,
  },
  pl3: {
    id: 'pl3',
    title: 'Weekend Vibes',
    description: 'Big room energy for Saturday afternoons.',
    cover:
        'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    isPublic: false,
    ownerId: 'me',
    trackIds: ['t7', 't8', 't9', 't10', 't11', 't1'],
    followerCount: 0,
    followedByMe: false,
  },
  pl4: {
    id: 'pl4',
    title: 'Indie Essentials',
    description: 'The indie records that defined the 2010s.',
    cover:
        'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    isPublic: true,
    ownerId: 'u2',
    trackIds: ['t4', 't5', 't6', 't12', 't9'],
    followerCount: 412,
    followedByMe: true,
  },
};

// ─── Participants
// ─────────────────────────────────────────────────────────────

export const PARTICIPANTS: Record<string, Participant> = {
  p_me: {
    id: 'me',
    username: 'alex_c',
    avatar:
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop',
    role: 'listener',
  },
  p1: {
    id: 'u1',
    username: 'marcus_dj',
    avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
    role: 'host',
  },
  p2: {
    id: 'u2',
    username: 'jordan_p',
    avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b829?w=80&h=80&fit=crop',
    role: 'co-host',
  },
  p3: {
    id: 'u3',
    username: 'tanya_r',
    avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop',
    role: 'listener',
  },
  p4: {
    id: 'u4',
    username: 'sean_k',
    avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop',
    role: 'listener',
  },
  p5: {
    id: 'u5',
    username: 'priya_s',
    avatar:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop',
    role: 'listener',
  },
  p6: {
    id: 'u6',
    username: 'kai_n',
    avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop',
    role: 'co-host',
  },
  p7: {
    id: 'u7',
    username: 'dmitri_s',
    avatar:
        'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=80&h=80&fit=crop',
    role: 'host',
  },
};

// ─── Rooms
// ────────────────────────────────────────────────────────────────────

export const ROOMS: Record<string, Room> = {
  rm1: {
    id: 'rm1',
    title: 'Synthwave Nights',
    description:
        'Late-night electronic, synth-heavy cuts, and dreamy 80s-influenced sounds. Come wind down.',
    hostId: 'u1',
    participants: [
      PARTICIPANTS.p1,
      PARTICIPANTS.p2,
      PARTICIPANTS.p3,
      PARTICIPANTS.p4,
      PARTICIPANTS.p5,
      PARTICIPANTS.p_me,
    ],
    currentTrackId: 't1',
    queue: [
      {trackId: 't2', addedBy: 'jordan_p'},
      {trackId: 't3', addedBy: 'alex_c'},
      {trackId: 't4', addedBy: 'tanya_r'},
    ],
    listenerCount: 23,
    maxCapacity: 50,
    isPublic: true,
    keepVotes: 15,
    skipVotes: 5,
    myVote: null,
  },
  rm2: {
    id: 'rm2',
    title: 'Lo-Fi Study Hall',
    description:
        'Instrumental and low-key. No drops, no builds — just background music that keeps you in the zone.',
    hostId: 'u2',
    participants: [PARTICIPANTS.p2, PARTICIPANTS.p3, PARTICIPANTS.p4],
    currentTrackId: 't4',
    queue: [
      {trackId: 't6', addedBy: 'tanya_r'},
      {trackId: 't3', addedBy: 'jordan_p'},
    ],
    listenerCount: 147,
    maxCapacity: 200,
    isPublic: true,
    keepVotes: 89,
    skipVotes: 12,
    myVote: null,
  },
  rm3: {
    id: 'rm3',
    title: 'Kendrick Hours',
    description:
        'All Kendrick, all night. DAMN. to good kid. We rotate. Respect the catalogue.',
    hostId: 'u3',
    participants: [PARTICIPANTS.p3, PARTICIPANTS.p4, PARTICIPANTS.p5],
    currentTrackId: 't7',
    queue: [{trackId: 't8', addedBy: 'sean_k'}],
    listenerCount: 89,
    maxCapacity: 100,
    isPublic: true,
    keepVotes: 71,
    skipVotes: 3,
    myVote: null,
  },
  rm4: {
    id: 'rm4',
    title: 'Arctic Monkeys Fan Club',
    description:
        'Whatever People Say I Am, That\'s What I\'m Not → AM and everything in between.',
    hostId: 'u4',
    participants: [PARTICIPANTS.p4, PARTICIPANTS.p5, PARTICIPANTS.p6],
    currentTrackId: 't10',
    queue: [
      {trackId: 't9', addedBy: 'priya_s'},
      {trackId: 't11', addedBy: 'kai_n'},
    ],
    listenerCount: 12,
    maxCapacity: 30,
    isPublic: true,
    keepVotes: 9,
    skipVotes: 2,
    myVote: null,
  },
  rm5: {
    id: 'rm5',
    title: 'Indie Feelings',
    description:
        'The xx, Phoebe Bridgers, Big Thief, Bon Iver. Slow, quiet, and full of feelings.',
    hostId: 'u6',
    participants: [PARTICIPANTS.p6, PARTICIPANTS.p5],
    currentTrackId: 't12',
    queue: [
      {trackId: 't5', addedBy: 'priya_s'},
      {trackId: 't4', addedBy: 'kai_n'},
    ],
    listenerCount: 31,
    maxCapacity: 60,
    isPublic: true,
    keepVotes: 22,
    skipVotes: 4,
    myVote: null,
  },
};

// ─── Initial chat messages
// ────────────────────────────────────────────────────

export const CHAT_MESSAGES: Record<string, ChatMessage[]> = {
  rm1: [
    {
      id: 'c1',
      userId: 'u2',
      username: 'jordan_p',
      text: 'this song is a perfect 10',
      timestamp: '10:41 PM',
    },
    {
      id: 'c2',
      userId: 'u3',
      username: 'tanya_r',
      text: 'agreed, never gets old',
      timestamp: '10:42 PM',
    },
    {
      id: 'c3',
      userId: 'u4',
      username: 'sean_k',
      text: 'that sax break is genuinely one of the best moments in music',
      timestamp: '10:43 PM',
    },
    {
      id: 'c4',
      userId: 'u1',
      username: 'marcus_dj',
      text: 'added Wait to the queue for after this',
      timestamp: '10:44 PM',
    },
    {
      id: 'c5',
      userId: 'u5',
      username: 'priya_s',
      text: 'perfect choice',
      timestamp: '10:44 PM'
    },
  ],
  rm2: [
    {
      id: 'c6',
      userId: 'u3',
      username: 'tanya_r',
      text:
          'anyone else literally incapable of studying without this room open',
      timestamp: '9:12 PM',
    },
    {
      id: 'c7',
      userId: 'u4',
      username: 'sean_k',
      text: 'lol yes, been here 4 hours',
      timestamp: '9:14 PM',
    },
  ],
};

// ─── Current user
// ─────────────────────────────────────────────────────────────

export const ME: User = {
  id: 'me',
  username: 'alex_c',
  displayName: 'Alex Chen',
  avatar:
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop',
  bio:
      'Electronic music obsessive based in Berlin. I build playlists the way other people build arguments — methodically and with strong opinions.',
  memberSince: 'January 2024',
  followerCount: 2341,
  followingCount: 184,
  playlistIds: ['pl1', 'pl2', 'pl3'],
  likedTrackIds: ['t1', 't4', 't7', 't9', 't12'],
  followedPlaylistIds: ['pl4'],
};

// ─── Helpers
// ──────────────────────────────────────────────────────────────────

export function fmtDuration(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function fmtCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

export const ROOMS_LIST = Object.values(ROOMS);
export const TRACKS_LIST = Object.values(TRACKS);
export const ARTISTS_LIST = Object.values(ARTISTS);
export const ALBUMS_LIST = Object.values(ALBUMS);

// ─── Legacy compatibility stubs (used by HomePage / FriendsPage)
// ──────────────

export interface Member {
  id: string;
  name: string;
  username: string;
  avatar: string;
  status: 'online'|'listening'|'offline';
  currentRoom?: Room;
}

export const MEMBERS: Member[] = [
  {
    id: 'u1',
    name: 'Marcus DJ',
    username: 'marcus_dj',
    avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop',
    status: 'listening',
    currentRoom: ROOMS['rm1'],
  },
  {
    id: 'u2',
    name: 'Jordan Park',
    username: 'jordan_p',
    avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
    status: 'online',
  },
  {
    id: 'u3',
    name: 'Tanya Rhodes',
    username: 'tanya_r',
    avatar:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop',
    status: 'listening',
    currentRoom: ROOMS['rm2'],
  },
  {
    id: 'u4',
    name: 'Sean Kim',
    username: 'sean_k',
    avatar:
        'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=80&h=80&fit=crop',
    status: 'offline',
  },
  {
    id: 'u5',
    name: 'Priya Singh',
    username: 'priya_s',
    avatar:
        'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop',
    status: 'listening',
    currentRoom: ROOMS['rm3'],
  },
  {
    id: 'u6',
    name: 'Leon Torres',
    username: 'leon_t',
    avatar:
        'https://images.unsplash.com/photo-1463453091185-61582044d556?w=80&h=80&fit=crop',
    status: 'online',
  },
];

export interface AppNotification {
  id: string;
  type:|'friend_joined'|'room_invite'|'liked_track'|'new_follower'|
      'friend_request'|'mention'|'reaction';
  fromUser: {name: string; avatar: string};
  content: string;
  roomName?: string;
  minutesAgo: number;
  read: boolean;
}

export function timeAgo(minutes: number): string {
  if (minutes < 60) return `${minutes}m ago`;
  const h = Math.floor(minutes / 60);
  return h < 24 ? `${h}h ago` : `${Math.floor(h / 24)}d ago`;
}

export const NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n1',
    type: 'new_follower',
    fromUser: {
      name: 'marcus_dj',
      avatar:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop',
    },
    content: 'started following you',
    minutesAgo: 2,
    read: false,
  },
  {
    id: 'n2',
    type: 'room_invite',
    fromUser: {
      name: 'tanya_r',
      avatar:
          'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop',
    },
    content: 'invited you to',
    roomName: 'Lo-Fi Study Hall',
    minutesAgo: 15,
    read: false,
  },
  {
    id: 'n3',
    type: 'new_follower',
    fromUser: {
      name: 'priya_s',
      avatar:
          'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop',
    },
    content: 'started following you',
    minutesAgo: 60,
    read: true,
  },
  {
    id: 'n4',
    type: 'reaction',
    fromUser: {
      name: 'sean_k',
      avatar:
          'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=80&h=80&fit=crop',
    },
    content: 'liked your playlist Synthwave Sunsets',
    minutesAgo: 180,
    read: true,
  },
];
