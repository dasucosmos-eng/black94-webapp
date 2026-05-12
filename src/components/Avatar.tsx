'use client';

import React from 'react';
import { BadgeCheck, Shield, Crown, Gem, Star, Sparkles } from 'lucide-react';

/* ═══════════════════════════════════════════════════════════════════════════════
   Avatar — Web-compatible avatar component
   ═══════════════════════════════════════════════════════════════════════════════ */

const AVATAR_COLORS = ['#1d9bf0', '#f91880', '#7856ff', '#ff7a00', '#00ba7c', '#ffd400', '#f4212e'];

function _hashName(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

function _getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

interface AvatarProps {
  uri?: string | null;
  name?: string;
  size?: number;
  className?: string;
}

export function Avatar({ uri, name = 'U', size = 40, className = '' }: AvatarProps) {
  const initials = _getInitials(name || 'U');
  const color = AVATAR_COLORS[_hashName(name || 'U') % AVATAR_COLORS.length];
  const sizeStyle = { width: size, height: size, fontSize: size * 0.38 };

  if (uri) {
    return (
      <img
        src={uri}
        alt={name || 'Avatar'}
        className={`rounded-full object-cover shrink-0 ${className}`}
        style={sizeStyle}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <div
      className={`rounded-full flex items-center justify-center text-white font-semibold shrink-0 select-none ${className}`}
      style={{ ...sizeStyle, backgroundColor: color }}
    >
      {initials}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   VerifiedBadge — Shows verification / badge status
   ═══════════════════════════════════════════════════════════════════════════════ */

interface VerifiedBadgeProps {
  badge?: string;
  isVerified?: boolean;
  size?: number;
  className?: string;
}

export function VerifiedBadge({ badge, isVerified, size = 16, className = '' }: VerifiedBadgeProps) {
  // If there's a custom badge (emoji/text), show that
  if (badge) {
    return (
      <span
        className={`inline-flex items-center justify-center leading-none shrink-0 ${className}`}
        style={{ fontSize: size }}
        title={badge}
      >
        {badge}
      </span>
    );
  }

  // If verified, show the blue checkmark
  if (isVerified) {
    return (
      <BadgeCheck
        className="shrink-0"
        style={{ width: size, height: size, color: '#1d9bf0', fill: '#1d9bf0' }}
      />
    );
  }

  return null;
}

export { _getInitials as getInitials, _hashName as getAvatarColorHash, AVATAR_COLORS };
