import { useEffect, useRef, type MouseEvent } from 'react'

/**
 * Para un `<dialog>` nativo que se monta sólo mientras está abierto: lo abre
 * con `showModal()` al montarse (el navegador se encarga del foco, de Escape y
 * de devolver el foco al cerrar) y bloquea el scroll de la página de fondo
 * mientras dure.
 *
 * `onClose` se llama al cerrarse por cualquier vía (Escape, el botón o un clic
 * fuera): el padre debe desmontar el diálogo.
 */
export function useModalDialog(onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (!dialog.open) dialog.showModal()

    // El scroll de la página es el de <html> (index.css le pone overflow-x),
    // así que es ahí donde hay que bloquearlo.
    const html = document.documentElement
    const previous = html.style.overflow
    html.style.overflow = 'hidden'
    return () => {
      html.style.overflow = previous
    }
  }, [])

  const dialogProps = {
    onClose,
    // Un clic en el propio <dialog> (no en su contenido) y fuera de su caja es
    // un clic en el fondo oscurecido.
    onClick: (event: MouseEvent<HTMLDialogElement>) => {
      if (event.target !== event.currentTarget) return
      const rect = event.currentTarget.getBoundingClientRect()
      const outside =
        event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom
      if (outside) onClose()
    },
  }

  return { ref, dialogProps }
}
