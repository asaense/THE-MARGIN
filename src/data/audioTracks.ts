export type AudioMoodId =
  | 'grand-archive'
  | 'foundations'
  | 'connection'
  | 'writers-challenge'
  | 'scholars-journal';

export interface AudioTrackMeta {
  id: AudioMoodId;
  wingLabel: string;
  title: string;
  instrumentation: string;
  filePath: string;
}

export const AUDIO_TRACKS: Record<AudioMoodId, AudioTrackMeta> = {
  'grand-archive': {
    id: 'grand-archive',
    wingLabel: 'The Grand Archive',
    title: 'Nocturne of the Grand Archive',
    instrumentation: 'Soft harp, warm piano, celesta & string pad',
    filePath: '/audio/grand-archive.mp3',
  },
  foundations: {
    id: 'foundations',
    wingLabel: 'The Foundations',
    title: 'Study of First Principles',
    instrumentation: 'Calm academic felt piano',
    filePath: '/audio/the-foundations.mp3',
  },
  connection: {
    id: 'connection',
    wingLabel: 'The Art of Connection',
    title: 'Thread of Silver Links',
    instrumentation: 'Delicate magical harp & celesta',
    filePath: '/audio/art-of-connection.mp3',
  },
  'writers-challenge': {
    id: 'writers-challenge',
    wingLabel: "The Writer's Challenge",
    title: "The Inkweaver's Trial",
    instrumentation: 'Cinematic fantasy orchestral study ambience',
    filePath: '/audio/writers-challenge.mp3',
  },
  'scholars-journal': {
    id: 'scholars-journal',
    wingLabel: "The Scholar's Journal",
    title: 'Candlelight Margin Reflections',
    instrumentation: 'Peaceful reflective solo piano',
    filePath: '/audio/scholars-journal.mp3',
  },
};

export const ORDERED_AUDIO_TRACKS: AudioTrackMeta[] = [
  AUDIO_TRACKS['grand-archive'],
  AUDIO_TRACKS.foundations,
  AUDIO_TRACKS.connection,
  AUDIO_TRACKS['writers-challenge'],
  AUDIO_TRACKS['scholars-journal'],
];

export function resolveMoodForPath(pathname: string): AudioMoodId {
  const clean = pathname.toLowerCase();
  if (clean.startsWith('/books/foundations')) return 'foundations';
  if (clean.startsWith('/books/connection')) return 'connection';
  if (clean.startsWith('/books/writers-challenge')) return 'writers-challenge';
  if (
    clean.startsWith('/books/scholars-journal') ||
    clean.startsWith('/profile') ||
    clean.startsWith('/settings')
  ) {
    return 'scholars-journal';
  }
  return 'grand-archive';
}
