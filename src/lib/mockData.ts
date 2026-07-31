import { Album, Artist, Playlist, Track, UserProfile } from "@/types/MockTypes";

export const artists: Artist[] = [
  {
    id: "a1",
    name: "Нічний Автобус",
    genre: "Синті-поп",
    monthlyListeners: 184320,
    followers: 42110,
    isVerified: true,
    palette: ["#3A2E52", "#8C6FB0"],
    bio: "Дует із Кривого Рогу, що склеює тепле аналогове звучання 80-х з текстами про нічні маршрути, зупинки на вимогу і людей, які в них їдуть.",
  },
  {
    id: "a2",
    name: "Скляні Міста",
    genre: "Інді-рок",
    monthlyListeners: 96410,
    followers: 21870,
    isVerified: true,
    palette: ["#1F3A3D", "#4E9A94"],
    bio: "Гурт із Львова, відомий щільними гітарними стінами та концертами, які завжди закінчуються довше, ніж заплановано.",
  },
  {
    id: "a3",
    name: "Кава з Молоком",
    genre: "Лоу-фай",
    monthlyListeners: 152870,
    followers: 33900,
    isVerified: false,
    palette: ["#4A2E22", "#C9925B"],
    bio: "Сольний проєкт продюсера з Одеси. Записує альбоми вдома, між третьою і шостою чашкою кави, звідси й назва.",
  },
  {
    id: "a4",
    name: "Бетонний Ліс",
    genre: "Електроніка",
    monthlyListeners: 71230,
    followers: 15400,
    isVerified: false,
    palette: ["#232323", "#5FB39C"],
    bio: "Київський продюсер, що будує треки з польових записів міста: трамваїв, ліфтів і будівельних кранів.",
  },
  {
    id: "a5",
    name: "Сузір'я Оріон",
    genre: "Дрім-поп",
    monthlyListeners: 60840,
    followers: 12980,
    isVerified: true,
    palette: ["#2A2340", "#8A7FD6"],
    bio: "Тріо з Дніпра, натхненне нічним небом і старими фотоапаратами. Кожен альбом — окрема пора року.",
  },
  {
    id: "a6",
    name: "Річка Смерек",
    genre: "Фолк",
    monthlyListeners: 44210,
    followers: 9870,
    isVerified: false,
    palette: ["#2F3A22", "#9AAE5C"],
    bio: "Гурт із Карпат, що поєднує автентичні мелодії з сучасною акустичною продюсерською роботою.",
  },
];

const trackTitles = [
  "Зупинка на вимогу",
  "Останній тролейбус",
  "Неонові вивіски",
  "Без адреси",
  "Сон у навушниках",
  "Осінь у дворі",
  "Тиша по опівночі",
  "Дощ над дахами",
  "Дорога додому",
  "Світло у вікні",
  "Кава на двох",
  "Порожні перони",
  "Мапа міста",
  "Другий поверх",
  "Вітер зі сходу",
  "Годинник на вежі",
  "Листи, які не надіслані",
  "Тихий двір",
  "Ранкова зміна",
  "Останній вагон",
];

function makeTracks(albumId: string, artistId: string, count: number, seed: number): Track[] {
  const tracks: Track[] = [];
  for (let i = 0; i < count; i++) {
    const titleIndex = (seed + i) % trackTitles.length;
    tracks.push({
      id: `${albumId}-t${i + 1}`,
      title: trackTitles[titleIndex],
      artistId,
      albumId,
      trackNumber: i + 1,
      durationSec: 140 + ((seed + i * 37) % 140),
      plays: 800 + ((seed + i * 913) % 900000),
    });
  }
  return tracks;
}

export const albums: Album[] = [
  {
    id: "al1",
    title: "Маршрут №7",
    artistId: "a1",
    year: 2024,
    type: "альбом",
    palette: ["#3A2E52", "#8C6FB0"],
    trackIds: [],
  },
  {
    id: "al2",
    title: "Зимові вивіски",
    artistId: "a1",
    year: 2022,
    type: "EP",
    palette: ["#2B2440", "#6F5FA8"],
    trackIds: [],
  },
  {
    id: "al3",
    title: "Кварцові стіни",
    artistId: "a2",
    year: 2023,
    type: "альбом",
    palette: ["#1F3A3D", "#4E9A94"],
    trackIds: [],
  },
  {
    id: "al4",
    title: "Домашній запис, том 3",
    artistId: "a3",
    year: 2024,
    type: "альбом",
    palette: ["#4A2E22", "#C9925B"],
    trackIds: [],
  },
  {
    id: "al5",
    title: "Третя чашка",
    artistId: "a3",
    year: 2021,
    type: "EP",
    palette: ["#3B2419", "#B67F49"],
    trackIds: [],
  },
  {
    id: "al6",
    title: "Кран №4",
    artistId: "a4",
    year: 2023,
    type: "альбом",
    palette: ["#232323", "#5FB39C"],
    trackIds: [],
  },
  {
    id: "al7",
    title: "Осінній цикл",
    artistId: "a5",
    year: 2024,
    type: "альбом",
    palette: ["#2A2340", "#8A7FD6"],
    trackIds: [],
  },
  {
    id: "al8",
    title: "Полонина",
    artistId: "a6",
    year: 2022,
    type: "альбом",
    palette: ["#2F3A22", "#9AAE5C"],
    trackIds: [],
  },
];

export const tracks: Track[] = albums.flatMap((album, idx) => {
  const generated = makeTracks(album.id, album.artistId, 6 + (idx % 4), idx * 7 + 3);
  album.trackIds = generated.map((t) => t.id);
  return generated;
});

export const playlists: Playlist[] = [
  {
    id: "p1",
    title: "Вечірня електричка",
    description: "Треки для довгої дороги додому, коли за вікном уже темно.",
    ownerId: "u1",
    palette: ["#2B2440", "#6F5FA8"],
    trackIds: [tracks[2].id, tracks[8].id, tracks[15].id, tracks[21].id, tracks[30].id],
    followers: 12840,
    isPublic: true,
  },
  {
    id: "p2",
    title: "Фон для навчання",
    description: "Без слів, без різких переходів — щоб не відволікатися від конспектів.",
    ownerId: "u1",
    palette: ["#1F3A3D", "#4E9A94"],
    trackIds: [tracks[35].id, tracks[36].id, tracks[10].id, tracks[11].id],
    followers: 8420,
    isPublic: true,
  },
  {
    id: "p3",
    title: "Ранкова кава",
    description: "Теплі лоу-фай ритми на перші пів години дня.",
    ownerId: "u1",
    palette: ["#4A2E22", "#C9925B"],
    trackIds: [tracks[16].id, tracks[17].id, tracks[18].id, tracks[0].id],
    followers: 5310,
    isPublic: false,
  },
  {
    id: "p4",
    title: "Карпатський вечір",
    description: "Фолк-плейлист для тих, хто скучив за горами.",
    ownerId: "u1",
    palette: ["#2F3A22", "#9AAE5C"],
    trackIds: [tracks[40].id, tracks[41].id, tracks[42].id],
    followers: 2190,
    isPublic: true,
  },
];

export const currentUser: UserProfile = {
  id: "u1",
  displayName: "Владислав Т.",
  email: "vladyslav@example.com",
  memberSince: "березень 2023",
  palette: ["#2C2730", "#E3A857"],
  followingArtistIds: ["a1", "a3", "a5"],
  playlistIds: playlists.map((p) => p.id),
  recentlyPlayedTrackIds: [tracks[2].id, tracks[16].id, tracks[35].id, tracks[8].id, tracks[40].id],
  stats: {
    minutesListened: 48210,
    topGenre: "Синті-поп",
    tracksLiked: 214,
  },
};

// --- helpers -------------------------------------------------------------

export function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)} млн`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)} тис.`;
  return `${n}`;
}

export function getArtist(id: string): Artist | undefined {
  return artists.find((a) => a.id === id);
}

export function getAlbum(id: string): Album | undefined {
  return albums.find((a) => a.id === id);
}

export function getPlaylist(id: string): Playlist | undefined {
  return playlists.find((p) => p.id === id);
}

export function getTrack(id: string): Track | undefined {
  return tracks.find((t) => t.id === id);
}

export function getTracksByIds(ids: string[]): Track[] {
  return ids.map(getTrack).filter((t): t is Track => Boolean(t));
}

export function getAlbumsByArtist(artistId: string): Album[] {
  return albums.filter((a) => a.artistId === artistId);
}

export function albumDurationSec(album: Album): number {
  return getTracksByIds(album.trackIds).reduce((sum, t) => sum + t.durationSec, 0);
}

export function playlistDurationSec(playlist: Playlist): number {
  return getTracksByIds(playlist.trackIds).reduce((sum, t) => sum + t.durationSec, 0);
}
