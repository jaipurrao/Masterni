/**
 * Centralized Masterni (@TheMasterNI) YouTube Channel & Chapter Video Mapping.
 *
 * To embed a specific @TheMasterNI YouTube video inside any chapter's lesson viewer,
 * add the 11-character YouTube video ID below keyed by chapterId
 * (e.g. 'c10-sci-ch1': 'dQw4w9WgXcQ').
 *
 * Any chapter without a specific video ID automatically searches directly inside
 * https://www.youtube.com/@TheMasterNI for that class, subject, and chapter topic.
 */
export const MASTER_YOUTUBE_CONFIG = {
  channelName: 'TheMasterNI',
  channelHandle: '@TheMasterNI',
  channelUrl: 'https://www.youtube.com/@TheMasterNI',
  playlistsUrl: 'https://www.youtube.com/@TheMasterNI/playlists',
  channelSearchBase: 'https://www.youtube.com/@TheMasterNI/search?query=',
};

export const CHAPTER_VIDEO_IDS: Record<string, string> = {
  // Paste exact 11-char @TheMasterNI YouTube video IDs here as you map lessons:
  // 'c10-sci-ch1': 'YOUR_VIDEO_ID',
  // 'c10-math-ch1': 'YOUR_VIDEO_ID',
};

export interface ChapterVideoLink {
  videoId: string | null;
  embedUrl: string | null;
  watchUrl: string;
  playlistsUrl: string;
  searchQuery: string;
}

export function getChapterVideoLink(
  chapterId: string,
  topicQuery: string,
  customVideoId?: string
): ChapterVideoLink {
  const resolvedId = customVideoId || CHAPTER_VIDEO_IDS[chapterId] || null;
  const cleanQuery = topicQuery.trim();
  if (resolvedId) {
    return {
      videoId: resolvedId,
      embedUrl: `https://www.youtube-nocookie.com/embed/${resolvedId}?rel=0`,
      watchUrl: `https://www.youtube.com/watch?v=${resolvedId}`,
      playlistsUrl: MASTER_YOUTUBE_CONFIG.playlistsUrl,
      searchQuery: cleanQuery,
    };
  }
  return {
    videoId: null,
    embedUrl: null,
    watchUrl: `${MASTER_YOUTUBE_CONFIG.channelSearchBase}${encodeURIComponent(cleanQuery)}`,
    playlistsUrl: MASTER_YOUTUBE_CONFIG.playlistsUrl,
    searchQuery: cleanQuery,
  };
}
