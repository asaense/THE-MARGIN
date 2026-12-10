import {Compass, Feather, Flame, Hourglass, Eye, ScrollText} from 'lucide-react';
import {SCHOLAR_AVATARS} from '@/src/data/avatars';

interface ScholarAvatarProps {
  avatarId?: string;
  photoURL?: string | null;
  displayName?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ScholarAvatar({
  avatarId = 'scholar_01',
  photoURL,
  displayName = 'Scholar',
  size = 'md',
}: ScholarAvatarProps) {
  const def = SCHOLAR_AVATARS.find((a) => a.id === avatarId) ?? SCHOLAR_AVATARS[0];

  const dims =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-16 h-16' : 'w-11 h-11';
  const iconSize = size === 'sm' ? 15 : size === 'lg' ? 28 : 20;

  if (photoURL) {
    return (
      <img
        src={photoURL}
        alt={`${displayName} avatar`}
        referrerPolicy="no-referrer"
        className={`${dims} rounded-full object-cover border border-[#C7A96B]/60 shrink-0`}
      />
    );
  }

  const renderGlyph = () => {
    switch (def.id) {
      case 'scholar_02':
        return <Feather size={iconSize} style={{color: def.accentColor}} aria-hidden="true" />;
      case 'scholar_03':
        return <Flame size={iconSize} style={{color: def.accentColor}} aria-hidden="true" />;
      case 'scholar_04':
        return <Compass size={iconSize} style={{color: def.accentColor}} aria-hidden="true" />;
      case 'scholar_05':
        return <Eye size={iconSize} style={{color: def.accentColor}} aria-hidden="true" />;
      case 'scholar_06':
        return <Hourglass size={iconSize} style={{color: def.accentColor}} aria-hidden="true" />;
      default:
        return <ScrollText size={iconSize} style={{color: def.accentColor}} aria-hidden="true" />;
    }
  };

  return (
    <div
      className={`${dims} rounded-full flex items-center justify-center border shrink-0`}
      style={{
        backgroundColor: def.primaryColor,
        borderColor: def.accentColor,
      }}
      aria-label={`${def.name} crest`}
    >
      {renderGlyph()}
    </div>
  );
}
