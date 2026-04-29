type Props = {
  variant?: 'light' | 'dark'
  compact?: boolean
  showTagline?: boolean
  className?: string
}

export default function Logo({ variant = 'dark', compact = false, showTagline = false, className = '' }: Props) {
  const isLight = variant === 'light'
  const src = '/lion_logo_orange.svg'

  if (compact) {
    return <img src={src} alt="Instituto Projeto Fé" className={`h-11 w-auto ${className}`} />
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img src={src} alt="" className="h-12 md:h-14 w-auto" />
      <div className="leading-none">
        <div className={`font-display font-light text-[10px] md:text-[11px] tracking-[0.32em] ${isLight ? 'text-white/85' : 'text-brand-navy/75'}`}>
          INSTITUTO
        </div>
        <div className={`font-display font-extrabold text-lg md:text-xl tracking-tight mt-1 ${isLight ? 'text-white' : 'text-brand-navy'}`}>
          PROJETO <span className="text-brand-orange">FÉ</span>
        </div>
        {showTagline && (
          <div className={`mt-1 font-display text-[9px] tracking-[0.25em] ${isLight ? 'text-white/70' : 'text-brand-navy/60'}`}>
            TRANSFORMANDO VIDAS ATRAVÉS DA FÉ
          </div>
        )}
      </div>
    </div>
  )
}
