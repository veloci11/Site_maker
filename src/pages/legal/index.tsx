import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { legalSections } from '../../../shared/legal'

export function LegalPage() {
  const { hash } = useLocation()

  useEffect(() => {
    const heading = document.getElementById(hash.slice(1))
    if (!heading?.closest('.legal-notice')) return
    heading.focus({ preventScroll: true })
    heading.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [hash])

  return (
    <article className="container page-section legal-notice">
      <h1 className="page-heading">Mentions légales et confidentialité</h1>

      <section className="stack stack--sm" aria-labelledby={legalSections.publisher}>
        <h2 id={legalSections.publisher} tabIndex={-1}>Mentions légales</h2>
        <ul>
          <li><strong>GIL Mathis</strong> · Entrepreneur individuel · SIRET 131 232 266 00018</li>
          <li><strong>FERREIRA Raphaël</strong> · Entrepreneur individuel · SIRET 949 241 616 00018</li>
        </ul>
        <p>
          <a href="mailto:contact@pixelito.dev">contact@pixelito.dev</a> · <Link to="/contact">Formulaire de contact</Link>
        </p>
        <p>
          Les contenus du site appartiennent à leurs titulaires. Leur réutilisation est soumise à autorisation,
          sous réserve des licences et exceptions applicables.
        </p>
      </section>

      <section className="stack stack--sm" aria-labelledby={legalSections.privacy}>
        <h2 id={legalSections.privacy} tabIndex={-1}>Politique de confidentialité</h2>
        <p>
          GIL Mathis et FERREIRA Raphaël traitent les demandes de Pixelito. L’entrepreneur indiqué sur le devis gère les données du projet.
        </p>
        <ul>
          <li>
            <strong>Contact et devis.</strong> Vos coordonnées, votre message et vos choix servent à préparer le devis demandé
            (mesures précontractuelles) ou à répondre aux autres messages (intérêt légitime). Le formulaire signale les champs obligatoires.
          </li>
          <li>
            <strong>Projet et facturation.</strong> Les échanges, les fichiers et les données de facturation servent à exécuter le contrat
            et à respecter nos obligations comptables.
          </li>
          <li>
            <strong>Sécurité.</strong> Notre intérêt légitime à protéger le site et ses formulaires justifie l’usage de données techniques,
            comme l’adresse IP.
          </li>
        </ul>
        <p>
          <strong>Accès et conservation.</strong> Les personnes chargées du dossier et les prestataires d’hébergement, de sécurité et d’envoi d’e-mails accèdent aux données nécessaires.
          Leur conservation dépend du suivi de la demande ou du projet et des délais légaux de conservation ou de recours.
          Vous pouvez demander des précisions sur les destinataires et les garanties d’éventuels transferts hors de l’Espace économique européen.
        </p>
        <p>
          <strong>Vos droits.</strong> Vous pouvez exercer vos droits d’accès, de rectification, d’effacement, de limitation et, selon le cas,
          d’opposition et de portabilité via le <Link to="/contact">formulaire de contact</Link>.
          Vous pouvez aussi <a href="https://www.cnil.fr/fr/adresser-une-plainte">saisir la CNIL</a>.
        </p>
      </section>

      <section className="stack stack--sm" aria-labelledby={legalSections.cookies}>
        <h2 id={legalSections.cookies} tabIndex={-1}>Cookies et stockage local</h2>
        <ul>
          <li><strong>Administration.</strong> Cookie de connexion valable sept jours maximum.</li>
          <li><strong>Configurateur.</strong> Vos choix sont enregistrés dans votre navigateur pendant 30 jours après le dernier enregistrement.</li>
        </ul>
        <p>Vous pouvez effacer ces données dans les réglages de votre navigateur.</p>
      </section>

      <section className="stack stack--sm" aria-labelledby={legalSections.quotes}>
        <h2 id={legalSections.quotes} tabIndex={-1}>Conditions de demande de devis</h2>
        <p>La demande est gratuite et sans engagement, pour les particuliers comme pour les professionnels.</p>
        <p>
          Les prix affichés sont indicatifs. Le devis précise qui réalise et facture le projet, le prix, les échéances, les livrables,
          les droits d’utilisation et, le cas échéant, l’acompte et les frais récurrents. La mise en ligne est comprise dans les forfaits. TVA non applicable.
        </p>
        <p>
          <strong>Rétractation.</strong> Pour un particulier qui signe à distance, le délai est en principe de 14 jours à compter de la conclusion du contrat.
          Les modalités et le formulaire type sont transmis avant la signature lorsque ce droit s’applique.
        </p>
        <p>
          Après un démarrage anticipé expressément demandé et si les informations requises ont été communiquées, le client qui se rétracte
          doit un montant proportionnel à la part du service fournie. Si la prestation est entièrement réalisée avant la fin du délai,
          le droit prend fin lorsque le client a expressément demandé de commencer plus tôt et reconnu cette conséquence avant le démarrage.
        </p>
        <p>
          <strong>Réclamations.</strong> Utilisez le <Link to="/contact">formulaire de contact</Link> en indiquant le devis concerné.
          Après une réclamation écrite restée sans solution, un particulier peut recourir à la médiation de la consommation dans les conditions légales.
        </p>
      </section>
    </article>
  )
}
