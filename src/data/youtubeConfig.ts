/**
 * Centralized Masterni YouTube Channel & Chapter Video Mapping.
 *
 * To embed a specific Masterni YouTube video inside any chapter's lesson viewer,
 * add the 11-character YouTube video ID below keyed by chapterId
 * (e.g. 'c10-sci-ch1': 'dQw4w9WgXcQ').
 *
 * Any chapter without a specific video ID automatically links to the Masterni
 * YouTube channel search for that exact class, subject, and chapter topic.
 */
export const MASTER_YOUTUBE_CONFIG = {
  channelName: 'Masterni',
  channelUrl: 'https://www.youtube.com/results?search_query=Masterni+JNV+NVS+CBSE',
  channelSearchBase: 'https://www.youtube.com/results?search_query=',
};

export const CHAPTER_VIDEO_IDS: Record<string, string> = {
  // Paste exact 11-char Masterni YouTube video IDs here as you publish lessons:
  // 'c10-sci-ch1': 'YOUR_VIDEO_ID',
  // 'c10-math-ch1': 'YOUR_VIDEO_ID',
};

export interface ChapterVideoLink {
  videoId: string | null;
  embedUrl: string | null;
  watchUrl: string;
  searchQuery: string;
}

export function getChapterVideoLink(
  chapterId: string,
  topicQuery: string,
  customVideoId?: string
): ChapterVideoLink {
  const resolvedId = customVideoId || CHAPTER_VIDEO_IDS[chapterId] || null;
  const fullQuery = `Masterni ${topicQuery} CBSE NCERT`;
  if (resolvedId) {
    return {
      videoId: resolvedId,
      embedUrl: `https://www.youtube-nocookie.com/embed/${resolvedId}?rel=0`,
      watchUrl: `https://www.youtube.com/watch?v=${resolvedId}`,
      searchQuery: fullQuery,
    };
  }
  return {
    videoId: null,
    embedUrl: null,
    watchUrl: `${MASTER_YOUTUBE_CONFIG.channelSearchBase}${encodeURIComponent(fullQuery)}`,
    searchQuery: fullQuery,
  };
}
