import { useEffect, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { legalPagePath, privacyPath, quoteConditionsPath } from '../../../shared/legal'

const legacySectionPaths: Record<string, string> = {
  '#confidentialite': privacyPath,
  '#cookies': `${privacyPath}#cookies`,
  '#conditions': quoteConditionsPath,
}

function LegalDocument({ title, id, children }: { title: string; id: string; children: ReactNode }) {
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (pathname === legalPagePath && legacySectionPaths[hash]) {
      void navigate(legacySectionPaths[hash], { replace: true })
      return
    }
    const heading = document.getElementById(hash.slice(1))
    if (!heading?.closest('.legal-notice')) return
    heading.focus({ preventScroll: true })
    heading.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [pathname, hash, navigate])

  return (
    <article className="container page-section legal-notice">
      <h1 id={id} className="page-heading" tabIndex={-1}>{title}</h1>
      {children}
    </article>
  )
}

export function LegalNoticePage() {
  return (
    <LegalDocument title="Mentions légales" id="edition">
      <div className="stack stack--sm">
        <p>
          Pixelito est le nom sous lequel deux entrepreneurs individuels présentent leurs prestations de création de sites internet.
          Le devis identifie l’entrepreneur qui s’engage pour le projet et émet la facture.
        </p>
        <ul>
          <li><strong>Mathis Gil</strong> · Entrepreneur individuel · SIRET 131 232 266 00018</li>
          <li><strong>Raphaël Ferreira</strong> · Entrepreneur individuel · SIRET 949 241 616 00018</li>
        </ul>
        <p>
          Adresse e-mail du studio : <a href="mailto:contact@pixelito.dev">contact@pixelito.dev</a>.
          Vous pouvez aussi utiliser le <Link to="/contact">formulaire de contact</Link>.
        </p>
        <h2>Propriété intellectuelle et références</h2>
        <p>
          Les droits sur les textes, le code, le logo et les autres créations originales de ce site appartiennent à leurs titulaires.
          Leur réutilisation est soumise à autorisation, sous réserve des exceptions et des licences applicables.
          Les exemples externes de la galerie sont crédités à leurs auteurs et illustrent des formats de site.
          Le devis indique les droits et les fichiers remis pour votre propre projet.
        </p>
      </div>
    </LegalDocument>
  )
}

export function PrivacyPolicyPage() {
  return (
    <LegalDocument title="Politique de confidentialité" id="confidentialite">
      <div className="stack stack--sm">
        <p>
          Mathis Gil et Raphaël Ferreira traitent les demandes adressées à Pixelito. Lorsqu’un projet est confié à l’un d’eux,
          l’entrepreneur identifié sur le devis traite les données nécessaires à sa prestation.
        </p>
        <h2>Données et usages</h2>
        <ul>
          <li>
            <strong>Contact et devis.</strong> Le prénom, le nom, l’e-mail et le message sont nécessaires pour répondre.
            Le téléphone, l’entreprise et la description de l’activité sont facultatifs. Depuis le configurateur, le forfait et les options
            choisis sont joints à la demande. Les mesures précontractuelles demandées fondent le traitement d’un devis.
            Pour les autres messages, le traitement repose sur l’intérêt légitime à répondre aux personnes qui nous contactent.
          </li>
          <li>
            <strong>Espace client.</strong> Le nom, l’e-mail, les données de connexion, les échanges, les contenus et les fichiers de projet
            servent à fournir l’espace et à suivre la prestation. Les données de facturation sont traitées pour exécuter le contrat
            et respecter les obligations comptables applicables.
          </li>
          <li>
            <strong>Sécurité.</strong> Des données techniques, dont l’adresse IP, servent à prévenir les envois abusifs et à protéger les accès.
            Ce traitement repose sur l’intérêt légitime à sécuriser le site et ses formulaires.
          </li>
        </ul>
        <p>
          La validation technique du formulaire et l’estimation de prix n’emportent aucune décision contractuelle automatisée.
          Un entrepreneur examine la demande avant de proposer un devis.
        </p>
        <h2>Accès aux données</h2>
        <p>
          Les personnes chargées du dossier accèdent aux informations utiles à son traitement.
          Les prestataires techniques interviennent pour faire fonctionner et sécuriser le site et, lorsque les notifications sont activées,
          pour acheminer les récapitulatifs par e-mail. Le formulaire permet de demander des précisions sur les destinataires
          et les garanties qui s’appliquent à d’éventuels transferts hors de l’Espace économique européen.
        </p>
        <h2>Conservation</h2>
        <p>
          Le traitement d’une demande couvre son examen et les échanges qui en découlent. Lorsqu’un projet démarre,
          son dossier sert au suivi de la prestation. Les pièces nécessaires à la comptabilité ou à la défense d’un droit
          peuvent faire l’objet d’une conservation distincte, selon les délais applicables.
          L’effacement des demandes à échéance fixe n’est pas automatisé.
        </p>
        <h2>Exercice de vos droits</h2>
        <p>
          Vous pouvez demander l’accès, la rectification ou l’effacement de vos données, ainsi que la limitation du traitement.
          Selon la base juridique, vous pouvez aussi vous opposer au traitement ou demander la portabilité de vos données.
          Le <Link to="/contact">formulaire de contact</Link> permet de transmettre votre demande au studio.
          Vous pouvez également <a href="https://www.cnil.fr/fr/adresser-une-plainte">adresser une réclamation à la CNIL</a>.
        </p>
      </div>
      <section className="stack stack--sm" aria-labelledby="cookies">
        <h2 id="cookies" tabIndex={-1}>Cookies et stockage local</h2>
        <ul>
          <li><strong>Connexion.</strong> Le cookie de session maintient l’accès à l’espace connecté pendant sept jours au maximum. La déconnexion met fin à la session.</li>
          <li><strong>Configurateur.</strong> Votre navigateur conserve les choix de forfait et d’options pour que vous puissiez reprendre le brouillon pendant 30 jours après son dernier enregistrement.</li>
        </ul>
        <p>
          Le site public ne charge actuellement aucun outil publicitaire ou de mesure d’audience.
          Les réglages de votre navigateur permettent d’effacer les cookies et les données locales de ce site.
        </p>
      </section>
    </LegalDocument>
  )
}

export function QuoteConditionsPage() {
  return (
    <LegalDocument title="Conditions de demande de devis" id="conditions">
      <div className="stack stack--sm">
        <h2>Envoyer une demande</h2>
        <p>
          Les particuliers et les professionnels peuvent décrire leur projet via le formulaire ou transmettre leurs choix depuis le configurateur.
          La demande est gratuite et sans engagement. Son enregistrement confirme sa réception par le site.
          Le projet et son prix font l’objet d’un devis distinct, à accepter avant le démarrage de la prestation.
        </p>
        <h2>Prix, frais et périmètre</h2>
        <p>
          Les prix du site et du configurateur sont indicatifs. Le devis précise le prestataire, le prix total, les prestations et livrables,
          le calendrier, la durée de validité de l’offre et les modalités de paiement. TVA non applicable.
        </p>
        <p>
          La mise en ligne est comprise dans les forfaits présentés. Le nom de domaine, l’hébergement récurrent et les abonnements à des services tiers
          peuvent entraîner des frais distincts. Le devis distingue les frais de création, les frais récurrents et les éventuels services externes.
          Les prestations supplémentaires font l’objet d’un accord préalable sur leur périmètre et leur prix.
        </p>
        <h2>Contenus et livrables</h2>
        <p>
          Si vous fournissez des textes, images, logos ou autres contenus, assurez-vous de disposer des droits nécessaires pour les communiquer
          et les utiliser dans votre projet. Le devis ou le contrat indique les fichiers remis, les conditions d’usage du site et, le cas échéant,
          les modalités de remise du code source ou de cession des droits.
        </p>
        <h2>Droits des consommateurs et réclamations</h2>
        <p>
          Lorsqu’un consommateur conclut un contrat de prestation à distance, le délai légal de rétractation est en principe de quatorze jours
          à compter de la conclusion du contrat. Les modalités et les éventuelles exceptions applicables sont précisées avant l’engagement.
          Un démarrage avant la fin de ce délai suppose une demande expresse dans les situations où le droit de rétractation s’applique.
        </p>
        <p>
          Pour une réclamation, utilisez le <Link to="/contact">formulaire de contact</Link> en précisant le devis ou le projet concerné.
          Après une réclamation écrite préalable restée sans solution, le recours à la médiation de la consommation est ouvert dans les conditions légales.
        </p>
      </div>
    </LegalDocument>
  )
}
