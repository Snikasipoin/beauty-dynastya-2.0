import { ArrowLeft, ArrowRight, ArrowUpRight, Globe, Sparkle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { conference } from '../data/conference'
import portrait from '../assets/images/conference/portrait.webp'

// В программу входят оба дня, указанные в афише.
const days = (Date.parse(conference.endDate) - Date.parse(conference.startDate)) / 86_400_000 + 1

export function ConferencePoster({ preview = false }: { preview?: boolean }) {
  const { t } = useTranslation()
  const Heading = preview ? 'h2' : 'h1'
  const titleId = preview ? 'conference-preview-title' : 'conference-title'

  return (
    <section id={preview ? 'conference-preview' : undefined} aria-labelledby={titleId}
      className={`conference-poster ${preview ? 'conference-teaser' : 'conference-hero'}`}>
      <div className="poster-frame">
        <div className="poster-masthead">
          <Heading id={titleId}>{t('conference.title')}</Heading>
          {preview ? (
            <p>{t('conference.registration')}<Sparkle aria-hidden="true" /></p>
          ) : (
            <a href="#top" className="conference-back"><ArrowLeft aria-hidden="true" />{t('conference.back')}</a>
          )}
        </div>
        <div className="poster-stage">
          <svg className="poster-backdrop" viewBox="0 0 1000 420" preserveAspectRatio="none" aria-hidden="true">
            <text x="-5" y="410" fontSize="500" textLength="1010" lengthAdjust="spacingAndGlyphs">CONFERENCE</text>
          </svg>
          <img className="conference-hero-image" src={portrait} width="1024" height="1536" alt=""
            loading={preview ? 'lazy' : 'eager'} fetchPriority={preview ? 'auto' : 'high'} />
          <div className="poster-copy">
            <span className="poster-script" lang="en" aria-hidden="true">Save the date</span>
            <svg className="poster-name" viewBox="0 0 244 200" role="img" aria-label={conference.name}>
              <text x="-3" y="93" fontSize="112" textLength="223" lengthAdjust="spacingAndGlyphs">BEAUTY</text>
              <text x="-3" y="195" fontSize="112" textLength="249" lengthAdjust="spacingAndGlyphs">DYNASTY</text>
            </svg>
            <time className="conference-date" dateTime={conference.startDate}>{t('conference.dates')}</time>
            <p className="poster-description">{t('conference.teaserDescription')}</p>
            <p className="poster-online"><Globe aria-hidden="true" />{t('conference.imageCaption')}</p>
          </div>
          <p className="poster-translation"><Sparkle aria-hidden="true" />{t('conference.benefits.translation.title')}</p>
          <dl className="conference-facts">
            <div><dt>{t('conference.daysLabel')}</dt><dd>{days}</dd></div>
            <div><dt>{t('conference.tracksLabel')}</dt><dd>{conference.tracks.length}</dd></div>
            <div className="conference-seats"><dt>{t('conference.freeSeatsLabel')}</dt><dd>{conference.freeSeats}</dd></div>
          </dl>
        </div>
        <div className="poster-footer">
          <span>{conference.tracks.join(' · ')}</span>
          {preview ? (
            <a href="#/conference">{t('conference.teaserCta')}<ArrowRight aria-hidden="true" /></a>
          ) : (
            <a href={conference.telegram} target="_blank" rel="noopener noreferrer" data-conference-cta
              title={t('conference.telegramHint')}>{t('conference.cta')}<ArrowUpRight aria-hidden="true" /></a>
          )}
        </div>
      </div>
    </section>
  )
}
