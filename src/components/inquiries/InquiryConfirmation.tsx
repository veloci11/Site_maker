import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import checkIcon from '../../assets/studio/check.webp?no-inline'
import { Button } from '../ui/button'
import './brief-form.css'

export function InquiryConfirmation() {
  const panel = useRef<HTMLElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    panel.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }, [])

  return (
    <section className="inquiry-confirmation" ref={panel}>
      <div role="status">
        <img className="inquiry-confirmation__icon" src={checkIcon} width="64" height="64" alt="" />
        <h2 ref={heading} tabIndex={-1}>Votre demande a bien été enregistrée.</h2>
        <p>Un développeur vous répondra au plus vite.</p>
      </div>
      <div className="inquiry-confirmation__actions">
        <Button asChild>
          <Link to="/">
            Retour à l’accueil <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </Button>
        <Link className="text-link" to="/exemples">Explorer les exemples</Link>
      </div>
    </section>
  )
}
