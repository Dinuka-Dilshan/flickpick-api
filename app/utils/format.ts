const compactFormatter = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});

/** Formats a number into compact notation (e.g. 2800000 → "2.8M", 21000 → "21K"). */
export const formatNumber = (num: number): string => compactFormatter.format(num);

/** Converts a duration in seconds to a human-readable string (e.g. 9120 → "2h 32m"). */
export function formatSeconds(seconds: number): string {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)

  if (hours === 0 && minutes === 0) return '0s'

  let time = ''
  if (hours !== 0) time = `${hours}h`
  if (minutes !== 0) {
    if (time) time += ' '
    time += `${minutes}m`
  }

  return time
}

/**
 * Resizes an IMDb image URL to the given pixel width.
 * IMDb URLs contain a `@._V1_` marker that can be replaced with resize params.
 * Returns the original URL unchanged if the marker is not present.
 * @param size - Target width in pixels (e.g. 300)
 */
export function getImageUrl(url: string, size: number): string {
  if (!url) return ''

  const parts = url.split('@._V1_')
  if (parts.length === 1) return url

  return `${parts[0]}@._V1_FMjpg_UX${size}_.jpg`
}
