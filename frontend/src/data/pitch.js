// Vídeo do pitch (até 5 minutos). Cole entre as aspas o link do YouTube (público ou não listado),
// ou '/pitch.mp4' se o arquivo estiver em frontend/public/.
const videoUrl = ''

// A variável VITE_PITCH_VIDEO_URL (em frontend/.env.local), se existir, vale no lugar da linha acima.
export const pitchVideoUrl = import.meta.env.VITE_PITCH_VIDEO_URL || videoUrl
