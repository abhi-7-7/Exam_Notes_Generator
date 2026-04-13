import React from 'react'
import { motion } from 'motion/react'
import { FcGoogle } from 'react-icons/fc'
import { auth, provider } from '../utils/firebase'
import { signInWithPopup } from 'firebase/auth'
import axios from 'axios'
import { server_URL } from '../App.jsx'
import { useDispatch} from 'react-redux'
import { setUserData } from '../redux/userSlice.js'

const MotionHeader = motion.header
const MotionDiv   = motion.div
const MotionButton = motion.button

/* ─── Design Tokens ─────────────────────────────────────────── */
const T = {
  bgMain:        '#F5F7FB',
  bgAlt:         '#EEF2F7',
  card:          '#FFFFFF',
  border:        '#E2E8F0',
  ocean:         '#4F7FC9',
  sky:           '#B6CBE3',
  harvest:       '#2F9E8F',
  valleyYellow:  '#E6DFAF',
  desert:        '#D9893A',
  sandy:         '#EAD3B8',
  mountain:      '#9B59B6',
  summit:        '#AFC6D9',
  textPrimary:   '#1E293B',
  textSecondary: '#475569',
  textMuted:     '#94A3B8',
}

const features = [
  { icon: '🎁', title: '50 FREE Credits', description: 'Start with 50 Credits to generate notes without paying.',          accent: '#2F9E8F', accentBg: '#E6DFAF' },
  { icon: '📚', title: 'Exam Notes',      description: 'Generate comprehensive exam notes effortlessly.',                  accent: '#4F7FC9', accentBg: '#B6CBE3' },
  { icon: '📝', title: 'Project Notes',   description: 'Well structured project notes for your assignments and projects.', accent: '#4F7FC9', accentBg: '#B6CBE3' },
  { icon: '📊', title: 'Charts & Graphs', description: 'Create visual aids to enhance your study materials.',             accent: '#9B59B6', accentBg: '#AFC6D9' },
  { icon: '💾', title: 'Download PDFs',   description: 'Download clean PDFs of your notes instantly.',                    accent: '#D9893A', accentBg: '#EAD3B8' },
]

const Auth = () => {
  const dispatch = useDispatch();
    const handleGoogleAuth = async () => {

    try {
      const result   = await signInWithPopup(auth, provider)
      const user     = result.user
      const name     = user.displayName
      const email    = user.email
      const response = await axios.post(server_URL + '/api/auth/google', { name, email }, { withCredentials: true })
      dispatch(setUserData(response.data));
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className='min-h-screen overflow-hidden px-8'
      style={{ background: T.bgMain, color: T.textPrimary, filter: 'saturate(90%)' }}>

      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        background: `
          radial-gradient(ellipse 80% 60% at 85% -5%,  #B6CBE388 0%, transparent 60%),
          radial-gradient(ellipse 55% 50% at -5% 90%,  #E6DFAF77 0%, transparent 55%),
          radial-gradient(ellipse 40% 35% at 50% 50%,  #AFC6D922 0%, transparent 70%),
          radial-gradient(ellipse 30% 25% at 95% 70%,  #EAD3B844 0%, transparent 55%)
        `,
      }} />

      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        backgroundImage: `repeating-linear-gradient(
          -45deg,
          transparent,
          transparent 28px,
          rgba(79,127,201,0.025) 28px,
          rgba(79,127,201,0.025) 29px
        )`,
      }} />

      <div style={{
        position: 'fixed', pointerEvents: 'none', zIndex: 0,
        top: '8%', right: '12%',
        width: 320, height: 320,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${T.sky}44 0%, transparent 70%)`,
        filter: 'blur(40px)',
      }} />
      <div style={{
        position: 'fixed', pointerEvents: 'none', zIndex: 0,
        bottom: '10%', left: '6%',
        width: 260, height: 260,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${T.valleyYellow}55 0%, transparent 70%)`,
        filter: 'blur(35px)',
      }} />
      <div style={{
        position: 'fixed', pointerEvents: 'none', zIndex: 0,
        top: '45%', left: '38%',
        width: 180, height: 180,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${T.summit}33 0%, transparent 70%)`,
        filter: 'blur(30px)',
      }} />

      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        backgroundColor: 'rgba(255,244,230,0.22)',
        mixBlendMode: 'multiply',
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>

        {/* HEADER */}
        <MotionHeader
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className='max-w-7xl mx-auto mt-8 rounded-2xl px-8 py-5'
          style={{
            background: 'rgba(255,255,255,0.82)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: `1px solid ${T.border}`,
            boxShadow: '0 4px 24px rgba(79,127,201,0.10)',
            display: 'flex', alignItems: 'center', gap: 12,
          }}
        >
          <div style={{
            width: 38, height: 38, borderRadius: 10, flexShrink: 0,
            background: `linear-gradient(135deg, ${T.ocean}, ${T.mountain})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 4px 12px ${T.ocean}55`, fontSize: 18,
          }}>📖</div>
          <div>
            <h1 className='text-2xl font-bold' style={{ color: T.textPrimary, letterSpacing: '-0.02em' }}>
              Exam Notes <span style={{ color: T.ocean }}>AI</span>
            </h1>
            <p className='text-xs mt-0.5' style={{ color: T.textMuted }}>
              Your AI-powered study companion for effortless exam preparation.
            </p>
          </div>
        </MotionHeader>

        {/* MAIN */}
        <main className='max-w-7xl mx-auto py-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center'>

          {/* Left */}
          <MotionDiv
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: T.sky, color: T.ocean,
              padding: '5px 14px', borderRadius: 999,
              fontSize: 12, fontWeight: 700, marginBottom: 22,
              border: `1px solid ${T.ocean}33`, letterSpacing: '0.03em',
            }}>
              ✨ AI-POWERED STUDY TOOL
            </div>

            <h1 className='text-5xl lg:text-6xl font-extrabold leading-tight'
              style={{ color: T.textPrimary, letterSpacing: '-0.03em' }}>
              Unlock{' '}
              <span style={{
                background: `linear-gradient(135deg, ${T.ocean}, ${T.mountain})`,
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>Smart</span>
              <br />AI Notes
            </h1>

            <MotionButton
              whileHover={{ y: -10, rotateX: 8, rotateY: -8, scale: 1.07 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18 }}
              className='mt-10 rounded-xl flex items-center font-semibold text-base'
              style={{
                background: '#FFFFFF',
                color: T.textPrimary,
                border: `1.5px solid ${T.border}`,
                boxShadow: '0 4px 18px rgba(0,0,0,0.10)',
                cursor: 'pointer',
                overflow: 'hidden',
                padding: 0,
              }}
              onClick={handleGoogleAuth}
            >
              {/* Coloured left stripe accent */}
              <span style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 54, height: 54, flexShrink: 0,
                background: `linear-gradient(160deg, ${T.sky}, ${T.summit})`,
                borderRight: `1px solid ${T.border}`,
              }}>
                
                <span style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: 32, height: 32,
                  background: '#FFFFFF',
                  borderRadius: '50%',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                }}>
                  <FcGoogle size={20} />
                </span>
              </span>
              <span style={{ padding: '0 22px', whiteSpace: 'nowrap' }}>
                Continue With Google
              </span>
            </MotionButton>

            <p className='mt-6 max-w-xl text-lg' style={{ color: T.textSecondary, lineHeight: 1.75 }}>
              You Get{' '}
              <span style={{
                fontWeight: 700, color: T.harvest,
                background: T.valleyYellow,
                padding: '2px 10px', borderRadius: 6,
              }}>50 FREE Credits</span>
              {' '}to create Exam Notes, Project Notes, Charts, Graphs and DOWNLOAD clean PDFs — instantly using AI.
            </p>

            <p className='mt-4 text-sm' style={{ color: T.textMuted }}>
              Start with 50 FREE Credits · Upgrade anytime for More · Instant access
            </p>
          </MotionDiv>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
            {features.map((f) => (
              <Feature key={f.title} {...f} />
            ))}
          </div>

        </main>
      </div>
    </div>
  )
}

function Feature({ icon, title, description, accent, accentBg }) {
  return (
    <MotionDiv
      whileHover={{ y: -12, rotateX: 8, rotateY: -8, scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
      className='relative rounded-3xl p-6'
      style={{
        background: 'rgba(255,255,255,0.80)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid #E2E8F0',
        boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
        transformStyle: 'preserve-3d',
        cursor: 'default',
        overflow: 'hidden',
      }}
    >
      {/* Soft accent wash */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 24,
        background: `linear-gradient(135deg, ${accentBg}99, transparent)`,
        opacity: 0.45, pointerEvents: 'none',
      }} />

      <div className='relative z-10' style={{ transform: 'translateZ(30px)' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          width: 46, height: 46,
          background: accentBg, borderRadius: 12,
          marginBottom: 14, fontSize: 22,
          border: `1.5px solid ${accent}44`,
          boxShadow: `0 3px 10px ${accent}22`,
        }}>
          {icon}
        </div>
        <h3 className='text-base font-semibold mb-1' style={{ color: '#1E293B' }}>{title}</h3>
        <p className='text-sm leading-relaxed'       style={{ color: '#475569' }}>{description}</p>
      </div>
    </MotionDiv>
  )
}

export default Auth