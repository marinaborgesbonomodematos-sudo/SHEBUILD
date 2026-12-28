// Confere uma lacuna. Devolve null se está certa, ou a mensagem de erro.
// placed: ids das opções que a usuária colocou na lacuna.
export function checkSlot(slot, placed, fallbackMessage = 'Ainda não confere.') {
  const hasIntruder = placed.some((id) => !slot.answer.includes(id))
  if (hasIntruder) return slot.wrongMessage ?? fallbackMessage
  const isMissing = slot.answer.some((id) => !placed.includes(id))
  if (isMissing) return slot.missingMessage ?? slot.wrongMessage ?? fallbackMessage
  return null
}
