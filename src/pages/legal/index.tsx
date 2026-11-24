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
        <p>
          Pixelito est le nom sous lequel deux entrepreneurs individuels présentent leurs prestations de création de sites internet.
          Le devis identifie l’entrepreneur qui s’engage pour le projet et émet la facture.
        </p>
        <ul>
          <li><strong>GIL Mathis</strong> · Entrepreneur individuel · SIRET 131 232 266 00018</li>
          <li><strong>FERREIRA Raphaël</strong> · Entrepreneur individuel · SIRET 949 241 616 00018</li>
        </ul>
        <p>
          Adresse e-mail de Pixelito : <a href="mailto:contact@pixelito.dev">contact@pixelito.dev</a>.
          Vous pouvez aussi utiliser le <Link to="/contact">formulaire de contact</Link>.
        </p>
        <h3>Propriété intellectuelle et références</h3>
        <p>
          Les droits sur les textes, le code, le logo et les autres créations originales de ce site appartiennent à leurs titulaires.
          Leur réutilisation est soumise à autorisation, sous réserve des exceptions et des licences applicables.
          Les exemples externes de la galerie sont crédités à leurs auteurs et illustrent des formats de site.
          Le devis indique les droits et les fichiers remis pour votre propre projet.
        </p>
      </section>

      <section className="stack stack--sm" aria-labelledby={legalSections.privacy}>
        <h2 id={legalSections.privacy} tabIndex={-1}>Politique de confidentialité</h2>
        <p>
          GIL Mathis et FERREIRA Raphaël traitent les demandes de Pixelito. Lorsqu’un projet est confié à l’un d’eux,
          l’entrepreneur identifié sur le devis traite les données nécessaires à sa prestation.
        </p>
        <h3>Données et usages</h3>
        <ul>
          <li>
            <strong>Contact et devis.</strong> Le prénom, le nom, l’e-mail et le message sont nécessaires pour répondre.
            Le téléphone, l’entreprise et la description de l’activité sont facultatifs. Depuis le configurateur, le forfait et les options
            choisis sont joints à la demande. Les mesures précontractuelles demandées fondent le traitement d’un devis.
            Pour les autres messages, le traitement repose sur l’intérêt légitime à répondre aux personnes qui nous contactent.
          </li>
          <li>
            <strong>Suivi du projet et facturation.</strong> Les échanges, les contenus et les fichiers transmis servent à réaliser la prestation.
            Les données de facturation sont traitées pour exécuter le contrat et respecter les obligations comptables applicables.
          </li>
          <li>
            <strong>Sécurité.</strong> Des données techniques, dont l’adresse IP, servent à prévenir les envois abusifs et à protéger les accès.
            Ce traitement repose sur l’intérêt légitime à sécuriser le site et ses formulaires.
          </li>
        </ul>
        <h3>Accès aux données</h3>
        <p>
          Les personnes chargées du dossier accèdent aux informations utiles à son traitement.
          Les prestataires techniques interviennent pour faire fonctionner et sécuriser le site et, lorsque les notifications sont activées,
          pour acheminer les récapitulatifs par e-mail. Le formulaire permet de demander des précisions sur les destinataires
          et les garanties qui s’appliquent à d’éventuels transferts hors de l’Espace économique européen.
        </p>
        <h3>Conservation</h3>
        <p>
          Le traitement d’une demande couvre son examen et les échanges qui en découlent. Lorsqu’un projet démarre,
          son dossier sert au suivi de la prestation. Les pièces nécessaires à la comptabilité ou à la défense d’un droit
          peuvent faire l’objet d’une conservation distincte, selon les délais applicables.
        </p>
        <h3>Exercice de vos droits</h3>
        <p>
          Vous pouvez demander l’accès, la rectification ou l’effacement de vos données, ainsi que la limitation du traitement.
          Selon la base juridique, vous pouvez aussi vous opposer au traitement ou demander la portabilité de vos données.
          Le <Link to="/contact">formulaire de contact</Link> permet de transmettre votre demande à Pixelito.
          Vous pouvez également <a href="https://www.cnil.fr/fr/adresser-une-plainte">adresser une réclamation à la CNIL</a>.
        </p>
      </section>

      <section className="stack stack--sm" aria-labelledby={legalSections.cookies}>
        <h2 id={legalSections.cookies} tabIndex={-1}>Cookies et stockage local</h2>
        <ul>
          <li><strong>Administration.</strong> Le cookie de session maintient la connexion à l’administration de Pixelito pendant sept jours au maximum. La déconnexion met fin à la session.</li>
          <li><strong>Configurateur.</strong> Votre navigateur conserve les choix de forfait et d’options pour que vous puissiez reprendre le brouillon pendant 30 jours après son dernier enregistrement.</li>
        </ul>
        <p>
          Le site public ne charge actuellement aucun outil publicitaire ou de mesure d’audience.
          Les réglages de votre navigateur permettent d’effacer les cookies et les données locales de ce site.
        </p>
      </section>

      <section className="stack stack--sm" aria-labelledby={legalSections.quotes}>
        <h2 id={legalSections.quotes} tabIndex={-1}>Conditions de demande de devis</h2>
        <h3>Envoyer une demande</h3>
        <p>
          Les particuliers et les professionnels peuvent décrire leur projet via le formulaire ou transmettre leurs choix depuis le configurateur.
          La demande est gratuite et sans engagement.
          Le projet et son prix font l’objet d’un devis distinct. La signature du devis engage les parties, sous réserve des droits légaux applicables.
        </p>
        <h3>Prix, frais et périmètre</h3>
        <p>
          Les prix du site et du configurateur sont indicatifs. Le devis précise le prestataire, le prix total, les prestations et livrables,
          le calendrier, la durée de validité de l’offre et les modalités de paiement. TVA non applicable.
          Si un acompte est prévu, le devis en précise le montant et la date de paiement. L’acompte est déduit du prix total.
        </p>
        <p>
          La mise en ligne est comprise dans les forfaits présentés. Le devis distingue les frais de création, les frais récurrents et les éventuels services externes.
          Les prestations supplémentaires font l’objet d’un accord préalable sur leur périmètre et leur prix.
        </p>
        <h3>Contenus et livrables</h3>
        <p>
          Si vous fournissez des textes, images, logos ou autres contenus, assurez-vous de disposer des droits nécessaires pour les communiquer
          et les utiliser dans votre projet. Le devis ou le contrat indique les fichiers remis, les conditions d’usage du site et, le cas échéant,
          les modalités de remise du code source ou de cession des droits.
        </p>
        <h3>Droits des consommateurs et réclamations</h3>
        <p>
          Pour un contrat de prestation conclu à distance par un consommateur, le droit de rétractation s’exerce en principe dans les 14 jours
          suivant la conclusion du contrat. Les modalités d’exercice et le formulaire type sont communiqués avant la signature lorsque ce droit s’applique.
        </p>
        <p>
          En cas de rétractation, l’acompte est remboursé. Si le consommateur a expressément demandé un démarrage anticipé et a reçu les informations
          requises, seul le montant correspondant à la part du service déjà fournie est dû. En cas d’exécution complète avant la fin du délai,
          le droit de rétractation prend fin si le consommateur a donné son accord exprès au démarrage et reconnu qu’il perdrait ce droit une fois la prestation terminée.
        </p>
        <p>
          Pour une réclamation, utilisez le <Link to="/contact">formulaire de contact</Link> en précisant le devis ou le projet concerné.
          Après une réclamation écrite préalable restée sans solution, le recours à la médiation de la consommation est ouvert dans les conditions légales.
        </p>
      </section>
    </article>
  )
}
