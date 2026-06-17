const compactFormatter = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export const formatNumber = (num: number): string => compactFormatter.format(num);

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

export function getImageUrl(url: string, size: number): string {
  if (!url) return ''

  const parts = url.split('@._V1_')
  if (parts.length === 1) return url

  return `${parts[0]}@._V1_FMjpg_UX${size}_.jpg`
}
