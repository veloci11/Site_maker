import envelope from '../../assets/studio/envelope.webp?no-inline'
import letter from '../../assets/studio/letter.webp?no-inline'
import lining from '../../assets/studio/lining.webp?no-inline'
import question from '../../assets/studio/question.webp?no-inline'
import reply from '../../assets/studio/reply.webp?no-inline'
import './studio-scenes.css'

/** Separate renders share one camera so that the paper slides inside the pocket. */
export function MailArt() {
  return (
    <div className="studio-mail" aria-hidden="true">
      <img src={lining} alt="" width="560" height="560" />
      <img className="studio-mail__letter" src={letter} alt="" width="560" height="560" />
      <img className="studio-mail__pocket" src={envelope} alt="" width="560" height="560" />
    </div>
  )
}

export function ConversationArt({ deferred = false }: { deferred?: boolean }) {
  const loading = deferred ? 'lazy' : 'eager'
  return (
    <div className="studio-conversation" aria-hidden="true">
      <img className="studio-conversation__question" src={question} alt="" width="400" height="400" loading={loading} />
      <img className="studio-conversation__reply" src={reply} alt="" width="320" height="320" loading={loading} />
    </div>
  )
}
