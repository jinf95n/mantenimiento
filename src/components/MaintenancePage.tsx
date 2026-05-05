import { motion } from 'framer-motion'
import { getClientConfig } from '@/lib/getClientConfig'

export default function MaintenancePage() {
  const config = getClientConfig()

  return (
    <div className="min-h-screen relative overflow-hidden">
      <BackgroundField />
      <ScanLine />

      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
        <Pill />
        <Headline />
        <Subcopy />
        <CTA wa={config.wa} />
        <BrandFooter />
      </main>
    </div>
  )
}

function ScanLine() {
  return (
    <div className="absolute top-0 left-0 right-0 h-[2px] overflow-hidden pointer-events-none z-20">
      <motion.div
        className="absolute top-0 h-full"
        style={{ background: '#F97415', width: '30%' }}
        animate={{ x: ['-30%', '350%'] }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
          repeatDelay: 1,
        }}
      />
    </div>
  )
}

function BackgroundField() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <Wireframe top="8%" left="5%" delay={0} duration={14} dx={18} dy={-14} rotIn={-4} rotOut={0} size="lg" />
      <Wireframe top="18%" right="8%" delay={2} duration={12} dx={-14} dy={14} rotIn={3} rotOut={-2} size="sm" />
      <Wireframe bottom="20%" left="10%" delay={1} duration={16} dx={-10} dy={-12} rotIn={-2} rotOut={4} size="sm" />
      <Wireframe bottom="14%" right="6%" delay={3} duration={18} dx={12} dy={10} rotIn={3} rotOut={-3} size="lg" />
    </div>
  )
}

interface WireframeProps {
  top?: string
  bottom?: string
  left?: string
  right?: string
  delay: number
  duration: number
  dx: number
  dy: number
  rotIn: number
  rotOut: number
  size: 'sm' | 'lg'
}

function Wireframe({ top, bottom, left, right, delay, duration, dx, dy, rotIn, rotOut, size }: WireframeProps) {
  const width = size === 'lg' ? 120 : 90
  const innerHeight = size === 'lg' ? 32 : 24

  return (
    <motion.div
      className="absolute"
      style={{ top, bottom, left, right, width, opacity: 0.06 }}
      animate={{
        x: [0, dx, 0],
        y: [0, dy, 0],
        rotate: [rotIn, rotOut, rotIn],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      <div style={{ background: '#94A3B8', height: 4, width: '60%', borderRadius: 2, marginBottom: 6 }} />
      <div style={{ background: '#94A3B8', height: innerHeight, width: '100%', borderRadius: 4, marginBottom: 6 }} />
      <div style={{ background: '#94A3B8', height: 4, width: '90%', borderRadius: 2, marginBottom: 4 }} />
      <div style={{ background: '#94A3B8', height: 4, width: '70%', borderRadius: 2, marginBottom: 8 }} />
      <div style={{ background: '#F97415', height: 10, width: '40%', borderRadius: 3 }} />
    </motion.div>
  )
}

function Pill() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-8"
      style={{
        background: 'rgba(249, 116, 21, 0.10)',
        border: '0.5px solid rgba(249, 116, 21, 0.35)',
      }}
    >
      <motion.div
        className="w-2 h-2 rounded-full"
        style={{ background: '#F97415' }}
        animate={{
          opacity: [1, 0.4, 1],
          scale: [1, 0.8, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <span className="text-xs font-medium" style={{ color: '#F97415' }}>
        Modo mantenimiento
      </span>
    </motion.div>
  )
}

function Headline() {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.45 }}
      className="text-3xl md:text-4xl font-bold tracking-tight leading-tight max-w-xl mb-3.5"
      style={{ color: '#F1F5F9' }}
    >
      Este sitio está en pausa temporal
    </motion.h1>
  )
}

function Subcopy() {
  return (
    <motion.p
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.7 }}
      className="text-base max-w-md mb-8 leading-relaxed"
      style={{ color: '#94A3B8' }}
    >
      Estamos realizando ajustes administrativos en el servicio. El acceso se restablecerá a la brevedad.
    </motion.p>
  )
}

function CTA({ wa }: { wa: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.95 }}
      className="mb-14"
    >
      <motion.a
        href={`https://wa.me/${wa}`}
        target="_blank"
        rel="noopener noreferrer"
        animate={{ scale: [1, 1.025, 1] }}
        transition={{
          duration: 3.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.97 }}
        className="inline-block px-6 py-3 rounded-lg text-sm font-semibold"
        style={{ background: '#F97415', color: '#0B0F1A' }}
      >
        Contactar al administrador
      </motion.a>
    </motion.div>
  )
}

function BrandFooter() {
  const letters = 'landing'.split('')

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.1, duration: 0.5 }}
      className="border-t pt-5 w-full max-w-sm flex flex-col items-center gap-2.5"
      style={{ borderColor: 'rgba(241, 245, 249, 0.10)' }}
    >
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="uppercase tracking-widest"
        style={{ color: '#64748B', fontSize: '10px', letterSpacing: '0.12em' }}
      >
        Sitio desarrollado por
      </motion.p>

      <div className="text-2xl font-extrabold tracking-tight flex items-baseline">
        <span>
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 1.35 + i * 0.07,
                duration: 0.45,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              style={{ color: '#F1F5F9' }}
            >
              <motion.span
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  repeatDelay: 5,
                  ease: 'easeInOut',
                  delay: 4 + i * 0.1,
                }}
                style={{ display: 'inline-block' }}
              >
                {letter}
              </motion.span>
            </motion.span>
          ))}
        </span>
        <motion.span
          initial={{ opacity: 0, scale: 0.3, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            delay: 1.85,
            type: 'spring',
            stiffness: 200,
            damping: 12,
          }}
          className="inline-block"
          style={{ color: '#F97415' }}
        >
          <motion.span
            animate={{ scale: [1, 1.06, 1] }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 2.6,
            }}
            className="inline-block"
          >
            24
          </motion.span>
        </motion.span>
      </div>

      <motion.a
        href="https://landing24.com.ar"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.6, duration: 0.6 }}
        whileHover={{ x: 4 }}
        className="text-xs mt-1"
        style={{ color: '#94A3B8' }}
      >
        ¿Querés un sitio así? →
      </motion.a>
    </motion.div>
  )
}