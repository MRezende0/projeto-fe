import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Heart } from 'lucide-react'
import { stats } from '../data/site'

const VIDEOS = [
  { src: 'https://videos.pexels.com/video-files/10740247/10740247-hd_1920_1080_25fps.mp4', start: 0,  end: 7 },
  { src: 'https://videos.pexels.com/video-files/19749256/19749256-hd_1920_1080_24fps.mp4', start: 21, end: 30 },
  { src: 'https://videos.pexels.com/video-files/34371186/14560591_1080_1920_25fps.mp4',    start: 2,  end: null },
  { src: 'https://videos.pexels.com/video-files/5434102/5434102-hd_1920_1080_25fps.mp4',   start: 3,  end: 8 },
  { src: 'https://videos.pexels.com/video-files/30059428/12893314_1080_1920_24fps.mp4',    start: 0,  end: 8 },
]

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const idxRef   = useRef(0)
  const lockedRef = useRef(false)
  const [activeIdx, setActiveIdx] = useState(0)
  const [fading,    setFading]    = useState(false)

  useEffect(() => {
    const v = videoRef.current!

    const loadAndPlay = (idx: number) => {
      const { src, start } = VIDEOS[idx]
      v.src = src
      v.load()
      const onMeta = () => {
        v.currentTime = start
        v.playbackRate = 0.65
        v.play().catch(() => {})
        v.removeEventListener('loadedmetadata', onMeta)
      }
      v.addEventListener('loadedmetadata', onMeta)
    }

    const advance = (nextIdx?: number) => {
      if (lockedRef.current) return
      lockedRef.current = true
      setFading(true)

      setTimeout(() => {
        const next = nextIdx !== undefined
          ? nextIdx
          : (idxRef.current + 1) % VIDEOS.length
        idxRef.current = next
        setActiveIdx(next)
        loadAndPlay(next)
        setFading(false)
        setTimeout(() => { lockedRef.current = false }, 800)
      }, 700)
    }

    const onTimeUpdate = () => {
      const { end } = VIDEOS[idxRef.current]
      if (end !== null && v.currentTime >= end) advance()
    }

    const onEnded = () => advance()

    v.addEventListener('timeupdate', onTimeUpdate)
    v.addEventListener('ended', onEnded)
    loadAndPlay(0)

    // expõe advance para os botões
    ;(v as any).__goTo = advance

    return () => {
      v.removeEventListener('timeupdate', onTimeUpdate)
      v.removeEventListener('ended', onEnded)
    }
  }, [])

  const goTo = (i: number) => {
    const v = videoRef.current
    if (v && (v as any).__goTo) (v as any).__goTo(i)
  }

  return (
    <section className="relative h-screen min-h-[680px] flex flex-col justify-end overflow-hidden bg-[#050a14]">
      <video
        ref={videoRef}
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
        style={{ opacity: fading ? 0 : 1 }}
      />

      {/* Overlay escuro */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050a14] via-[#050a14]/60 to-[#050a14]/15" />

      {/* Conteúdo */}
      <div className="container-px relative pb-20 md:pb-28 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-end">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
            className="lg:col-span-7 text-white"
          >
            <span className="eyebrow !text-brand-orange">
              <span className="w-8 h-[2px] bg-brand-orange" />
              Instituto Projeto Fé · Marília/SP
            </span>

            <h1 className="heading-xl mt-5 text-balance text-white">
              Toda criança merece um{' '}
              <span className="font-serif-display italic font-medium text-brand-orange">
                futuro
              </span>
              .
            </h1>

            <p className="mt-6 text-lg md:text-xl text-white/70 max-w-xl leading-relaxed">
              Quando uma criança encontra oportunidades, uma família ganha
              esperança e toda a cidade é transformada. Estamos ampliando
              espaços, mas acima de tudo, ampliando possibilidades.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/doe" className="btn-primary">
                <Heart size={18} fill="currentColor" /> Quero transformar vidas
              </Link>
              <Link to="/projetos" className="btn-outline">
                Conheça os projetos <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>

          {/* Stats minimalistas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: 'easeOut', delay: 0.3 }}
            className="lg:col-span-5"
          >
            <div className="grid grid-cols-2 gap-x-8 gap-y-7">
              {stats.map((s, i) => (
                <div key={s.label} className={`text-white ${i % 2 === 0 ? 'border-l border-brand-orange/40 pl-5' : 'pl-5'}`}>
                  <div className="font-display font-black text-4xl md:text-5xl text-brand-orange leading-none tracking-tight">
                    {s.value}
                  </div>
                  <p className="mt-1.5 text-xs text-white/50 uppercase tracking-[0.14em] font-display font-medium leading-snug">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Indicadores */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {VIDEOS.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-[3px] rounded-full transition-all duration-500 ${
              i === activeIdx ? 'w-8 bg-brand-orange' : 'w-3 bg-white/30'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
