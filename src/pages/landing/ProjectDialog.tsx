import { useModalDialog } from '../../hooks/useModalDialog'
import type { ServiceOption } from '../../types/ctaForm'
import { Icon } from './Icons'
import type { LandingProject } from './content'
import s from './Landing.module.css'

interface ProjectDialogProps {
  project: LandingProject
  onClose: () => void
  /** "Quiero una reforma así": abre el formulario con el tipo de reforma del proyecto. */
  onQuote: (service: ServiceOption) => void
}

export function ProjectDialog({ project, onClose, onQuote }: ProjectDialogProps) {
  const { ref, dialogProps } = useModalDialog(onClose)

  return (
    <dialog ref={ref} className={s['project-dialog']} aria-labelledby="project-modal-title" {...dialogProps}>
      <button type="button" className={s['dialog-close']} onClick={onClose} aria-label="Cerrar proyecto">
        <Icon name="close" />
      </button>
      <img src={project.image} alt={project.modalAlt} />
      <div className={s['project-modal-content']}>
        <p className={s.eyebrow}>{project.modalPlace}</p>
        <h2 id="project-modal-title">{project.modalTitle}</h2>
        <p>{project.modalText}</p>
        <button type="button" className={s.button} onClick={() => onQuote(project.service)}>
          Quiero una reforma así
        </button>
      </div>
    </dialog>
  )
}
