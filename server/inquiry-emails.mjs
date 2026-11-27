import { readFileSync } from 'node:fs';
import { getOffer, isPublicOffer } from '../shared/catalog.ts';
import { getPublicOptions } from '../shared/offer-options.ts';
import { siteOrigin } from '../shared/seo.ts';
import { escapeHtml } from './seo.mjs';

const paragraphStyle = 'margin:0 0 7px;line-height:1.55;overflow-wrap:anywhere;';
const assets = `${siteOrigin}/assets/email`;
const siteName = new URL(siteOrigin).hostname;
const planBackgrounds = {
  vitrine: {
    color: '#142345',
    gradient: 'linear-gradient(108deg,#12377f 0%,#1256c9 33%,#172957 60%,#912921 83%,#251320 100%)',
  },
  connecte: {
    color: '#392248',
    gradient: 'linear-gradient(111deg,#10162c 0%,#51204f 24%,#ac3b7c 43%,#3d6767 66%,#15766e 82%,#0c4d4a 100%)',
  },
  immersif: {
    color: '#721e12',
    gradient: 'linear-gradient(108deg,#721b18 0%,#a92419 24%,#d93b10 52%,#ea630e 77%,#f29b27 100%)',
  },
};

function paragraph(value) {
  return `<p style="${paragraphStyle}">${escapeHtml(value).replace(/\r\n?|\n/g, '<br>')}</p>`;
}

function section(title, content) {
  return `<div style="margin-top:20px;padding-top:17px;border-top:1px solid #dddce0;">
    <h2 style="margin:0 0 7px;font-size:17px;line-height:1.4;color:#111111;">${escapeHtml(title)}</h2>
    ${content}
  </div>`;
}

export function selectedPlan(quote, offerId) {
  if (!isPublicOffer(offerId) || !Array.isArray(quote?.lines) || !quote.lines.some(line => line.key === 'base')) return null;
  const publicOptions = new Set(getPublicOptions(offerId).map(option => option.id));
  const extras = quote.lines.filter(line => !line.included && publicOptions.has(line.key));
  return {
    offerId,
    name: getOffer(offerId).title,
    options: extras.filter(line => line.billing === 'once').map(line => line.label),
    monthly: extras.filter(line => line.billing === 'monthly').map(line => line.label),
  };
}

function planSections(plan) {
  const sections = [];
  if (plan.options.length) sections.push({ label: 'Options sélectionnées', values: plan.options });
  if (plan.monthly.length) sections.push({ label: 'Suivi mensuel', values: plan.monthly });
  return sections;
}

export function planText(plan) {
  if (!plan) return '';
  const selections = planSections(plan).map(({ label, values }) => `${label}\n${values.map(value => `- ${value}`).join('\n')}`);
  return [`Forfait choisi : ${plan.name}`, ...selections].join('\n\n');
}

function renderPlan(plan, imageId) {
  if (!plan) return '';
  const { color, gradient } = planBackgrounds[plan.offerId];
  const choices = planSections(plan).map(({ label, values }) => `<h3 style="margin:0 0 4px;font-size:16px;color:#111111;">${escapeHtml(label)}</h3>
    <ul style="margin:0 0 8px;padding-left:21px;line-height:1.55;">${values.map(value => `<li>${escapeHtml(value)}</li>`).join('')}</ul>`).join('');
  const radius = choices ? '14px 14px 0 0' : '14px';
  return `<table class="selected-plan" role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:23px 0 0;border-collapse:separate;table-layout:fixed;">
    <tr><td bgcolor="${color}" style="background-color:${color};background-image:${gradient};border-radius:${radius};color:#ffffff;">
      <h2 style="margin:0;font:700 16px/1.4 Arial,Helvetica,sans-serif;color:#ffffff;">
        <img src="cid:${imageId}" alt="Forfait choisi : ${escapeHtml(plan.name)}" width="536" height="96" style="display:block;width:100%;max-width:536px;height:auto;border:0;border-radius:${radius};font:700 16px/1.4 Arial,Helvetica,sans-serif;color:#ffffff;">
      </h2>
    </td></tr>${choices ? `
    <tr><td bgcolor="#f8f8fb" style="padding:15px 19px 9px;border:1px solid #e6e3eb;border-top:0;border-radius:0 0 14px 14px;color:#32323c;">
      ${choices}
    </td></tr>` : ''}
  </table>`;
}

function renderEmail({ title, preheader, illustration, intro, details = '', plan, action, afterAction = '' }) {
  const imageId = plan ? `pixelito-plan-${plan.offerId}` : '';
  const html = `<!doctype html>
<html lang="fr" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} · Pixelito</title>
  <style>
    @media only screen and (max-width:480px) {
      .outer { padding:12px 8px !important; }
      .inset { padding-left:20px !important; padding-right:20px !important; }
      .title { font-size:30px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#eff0f4;">
  <div lang="fr" dir="ltr" style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${escapeHtml(preheader)}</div>
  <table lang="fr" dir="ltr" role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#eff0f4;">
    <tr><td class="outer" align="center" style="padding:22px 14px;">
      <!--[if mso]><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;table-layout:fixed;background-color:#ffffff;border-radius:22px;overflow:hidden;">
        <tr><td class="inset" bgcolor="#ffffff" style="padding:23px 32px;">
          <img src="${assets}/pixelito-logo.png" alt="Pixelito" width="178" height="38" style="display:block;border:0;font:600 24px Arial,sans-serif;color:#111111;background-color:#ffffff;">
        </td></tr>
        <tr><td bgcolor="#d4bcf4">
          <img src="${assets}/${illustration}" alt="" width="600" style="display:block;width:100%;height:auto;max-width:600px;border:0;aspect-ratio:1200 / 370;">
        </td></tr>
        <tr><td class="inset" style="padding:24px 32px 26px;font:16px/1.5 Arial,Helvetica,sans-serif;color:#32323c;">
          <h1 class="title" style="margin:0;font-size:43px;line-height:1.12;letter-spacing:-.04em;font-weight:700;color:#111111;">${escapeHtml(title)}</h1>
          <div style="margin-top:22px;padding-top:17px;border-top:1px solid #dddce0;">${intro}</div>
          ${details}
          ${renderPlan(plan, imageId)}
          <div style="margin-top:20px;padding-top:20px;border-top:1px solid #dddce0;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
              <td bgcolor="#111111" style="border-radius:999px;mso-padding-alt:12px 20px;">
                <a href="${escapeHtml(action.href)}" style="display:inline-block;padding:12px 20px;color:#ffffff;text-decoration:none;font:bold 16px/20px Arial,Helvetica,sans-serif;overflow-wrap:anywhere;border-radius:999px;">${escapeHtml(action.label)} <span aria-hidden="true">&rarr;</span></a>
              </td>
            </tr></table>
            ${afterAction}
          </div>
          <p style="margin:21px 0 0;padding-top:15px;border-top:1px solid #dddce0;">
            <a href="${siteOrigin}/" style="color:#111111;">${siteName}</a>
          </p>
        </td></tr>
      </table>
      <!--[if mso]></td></tr></table><![endif]-->
    </td></tr>
  </table>
</body>
</html>`;
  if (!imageId) return { html };
  const filename = `${imageId}.jpg`;
  return {
    html,
    attachments: [{
      filename,
      content_id: imageId,
      content_type: 'image/jpeg',
      content: readFileSync(new URL(`./assets/email/${filename}`, import.meta.url), 'base64'),
    }],
  };
}

export function renderStudioEmail({ inquiry, brief, plan }) {
  const mailto = `mailto:${encodeURIComponent(inquiry.email).replace('%40', '@')}`;
  const message = brief?.message ?? inquiry.message;
  const optionalDetails = [
    inquiry.phone && `Téléphone · ${inquiry.phone}`,
    inquiry.company && `Entreprise · ${inquiry.company}`,
    brief?.activity && `Activité · ${brief.activity}`,
  ].filter(Boolean);
  return renderEmail({
    title: 'Nouveau message',
    preheader: 'Une nouvelle demande a été enregistrée sur Pixelito.',
    illustration: 'contact-message.jpg',
    intro: `<p style="${paragraphStyle}font-size:20px;font-weight:bold;color:#111111;">${escapeHtml(inquiry.name)}</p>
      <p style="${paragraphStyle}"><a href="${escapeHtml(mailto)}" style="color:#32323c;">${escapeHtml(inquiry.email)}</a></p>
      ${optionalDetails.map(paragraph).join('')}`,
    details: section('Message', paragraph(message)),
    plan,
    action: { href: mailto, label: inquiry.first_name ? `Répondre à ${inquiry.first_name}` : 'Répondre au contact' },
  });
}

export function renderReceiptEmail({ plan }) {
  const confirmation = 'Merci pour votre message. L’équipe Pixelito vous recontactera au plus vite.';
  const replyHint = 'Vous pouvez répondre à cet e-mail pour compléter votre demande.';
  return {
    text: ['Bonjour,', confirmation, planText(plan), replyHint, 'L’équipe Pixelito', siteOrigin].filter(Boolean).join('\n\n'),
    ...renderEmail({
      title: 'Message bien reçu',
      preheader: 'Votre demande a bien été enregistrée par Pixelito.',
      illustration: 'contact-receipt.jpg',
      intro: `${paragraph('Bonjour,')}${paragraph(confirmation)}`,
      plan,
      action: { href: `${siteOrigin}/`, label: 'Découvrir Pixelito' },
      afterAction: `<p style="margin:12px 0 0;line-height:1.55;">${escapeHtml(replyHint)}</p>`,
    }),
  };
}
