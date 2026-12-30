// Descobre como mostrar o vídeo a partir do endereço: YouTube (iframe) ou arquivo (<video>).
export function videoSource(url) {
  if (!url) return null
  const id = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]+)/)?.[1]
  // youtube-nocookie: o YouTube só grava cookies se a pessoa der play
  if (id) return { type: 'youtube', src: `https://www.youtube-nocookie.com/embed/${id}` }
  return { type: 'file', src: url }
}
