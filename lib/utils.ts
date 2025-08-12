import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format viewer count for display
export function formatViewerCount(count: number | undefined): string {
  if (!count) return '0';
  
  if (count < 1000) {
    return count.toString();
  } else if (count < 1000000) {
    return `${(count / 1000).toFixed(1)}K`;
  } else {
    return `${(count / 1000000).toFixed(1)}M`;
  }
}

// Format follower count for display
export function formatFollowerCount(count: number | undefined): string {
  if (!count) return '0 followers';
  
  if (count < 1000) {
    return `${count} followers`;
  } else if (count < 1000000) {
    return `${(count / 1000).toFixed(1)}K followers`;
  } else {
    return `${(count / 1000000).toFixed(1)}M followers`;
  }
}

// Get time ago from date string
export function getTimeAgo(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) {
    return 'just now';
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  } else {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days} day${days === 1 ? '' : 's'} ago`;
  }
}

// Format stream duration
export function formatDuration(hours: number | undefined): string {
  if (!hours) return '';
  
  if (hours < 1) {
    const minutes = Math.floor(hours * 60);
    return `${minutes}m`;
  } else {
    const wholeHours = Math.floor(hours);
    const minutes = Math.floor((hours - wholeHours) * 60);
    if (minutes === 0) {
      return `${wholeHours}h`;
    }
    return `${wholeHours}h ${minutes}m`;
  }
}

// Get optimized image URL with imgix parameters
export function getOptimizedImageUrl(
  url: string | undefined,
  width: number,
  height?: number,
  options: { fit?: 'crop' | 'scale' | 'fill'; auto?: string } = {}
): string {
  if (!url) return '';
  
  const { fit = 'crop', auto = 'format,compress' } = options;
  let params = `w=${width}&auto=${auto}&fit=${fit}`;
  
  if (height) {
    params += `&h=${height}`;
  }
  
  return `${url}?${params}`;
}

// Truncate text to specified length
export function truncateText(text: string | undefined, maxLength: number): string {
  if (!text) return '';
  
  if (text.length <= maxLength) {
    return text;
  }
  
  return text.substring(0, maxLength).trim() + '...';
}