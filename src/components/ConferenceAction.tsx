import { useEffect, useRef } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { conference } from '../data/conference'

export function ConferenceAction({ preview = false }: { preview?: boolean }) {
  const { t } = useTranslation()
  const link = useRef<HTMLAnchorElement>(null)
  const Arrow = preview ? ArrowRight : ArrowUpRight

  useEffect(() => {
    const element = link.current
    if (!element || !window.IntersectionObserver) return

    // Блик запускается, когда кнопка попадает в поле зрения, даже далеко внизу страницы.
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute('data-in-view', entry.intersectionRatio >= 0.6)
    }, { threshold: 0.6 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <a ref={link} className="conference-action"
      href={preview ? '#/conference' : conference.telegram}
      {...(!preview && {
        target: '_blank',
        rel: 'noopener noreferrer',
        title: t('conference.telegramHint'),
        'data-conference-cta': true,
      })}>
      {t(preview ? 'conference.teaserCta' : 'conference.cta')}
      <Arrow aria-hidden="true" />
    </a>
  )
}
