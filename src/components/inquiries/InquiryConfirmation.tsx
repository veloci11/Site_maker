import { useEffect, useRef } from 'react'
import { ArrowRight, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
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
        <span className="inquiry-confirmation__icon">
          <Mail size={28} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h2 ref={heading} tabIndex={-1}>Votre demande a bien été enregistrée.</h2>
        <p>Un développeur vous contactera au plus vite pour échanger sur votre projet.</p>
      </div>
      <div className="inquiry-confirmation__actions">
        <Button asChild className="inquiry-confirmation__home">
          <Link to="/">
            Retour à l’accueil <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </Button>
        <Link className="text-link" to="/exemples">Explorer les exemples</Link>
      </div>
    </section>
  )
}
