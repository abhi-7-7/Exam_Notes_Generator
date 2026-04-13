// import React from 'react'
// import { motion } from 'motion/react'
// import logo from '../assets/logo.png'
// import { useNavigate } from 'react-router-dom'
// import axios from 'axios'   
// import { useDispatch } from 'react-redux'
// import { setUserData } from '../redux/userSlice.js'
// import { server_URL } from '../App.jsx'

// const MotionButton = motion.button
// const MotionDiv = motion.div

// function Footer() {
//     const dispatch = useDispatch();
//     const navigate = useNavigate();
//     const handleSignOut = async () => {
//         try {
//           await axios.post(server_URL + '/api/auth/logout', {}, { withCredentials: true })
//           dispatch(setUserData(null))
//           navigate('/auth')
//         } catch (error) {
//           console.error('Error during sign out:', error)
//         }
//       }
//   return (
//     <MotionDiv
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{opacity: 2 , y: 0}}
//         viewport={{once: true}}
//         transition={{ duration: 0.7 }}
//         className='z-10 mx-6 mb-6 mt-24 rounded-2xl bg-linear-to-br from-black/90 via-black/80 to-black/90 backdrop-blur-2xl border-white/10 px-8 py-8 shadow-[0_25px_60px_rgba(0,0,0,0.7)]'>
//             <div className='grid grid-cols-1 md:grid-cols-3 gap-8 items-start'>
//                 <MotionDiv
//                 whileHover={{rotateX: 6, rotateY: -6}}
//                 className='flex flex-cols gap-4 transform-gpu'
//                 style={{transformStyle: "preserve-3d"}}>
//                     <div className='flex items-center gap-3 cursor-pointer'>
//                         <img src={logo} alt="Logo" className='w-9 h-9 object-contain' />
//                         <span className='text-lg font-semibold bg-linear-to-br from-white via-gray-300 to-white bg-clip-text text-transparent'
//                         style={{textShadow: "0 6px 18px rgba(0, 0, 0, 0.5)"}}>Exam Notes <span className='text-gray-400'>AI</span></span>
//                     </div>
//                 <p className=''>ExamNotes AI helps students generate concise and accurate notes from their study materials from various sources.</p>
//                 </MotionDiv>
//                 <div className='text-center'>
//                     <h1 className='text-sm font-semibold text-white mb-4'>Quick Links</h1>
//                     <ul className='space-y-2 text-sm'>
//                         <li onClick={() => navigate('/notes')} className='text-gray-300 hover:text-white transition-colors'>Notes</li>
//                         <li onClick={() => navigate('/history')} className='text-gray-300 hover:text-white transition-colors'>History</li>
//                         <li onClick={() => navigate('/pricing')} className='text-gray-300 hover:text-white transition-colors'>Pricing</li>
//                     </ul>
//                 </div>

//                 <div className='text-center'>
//                     <h1 className='text-sm font-semibold text-white mb-4'>Support and Account</h1>
//                     <ul className='space-y-2 text-sm'>
//                         <li onClick={() => navigate('/auth')} className='text-gray-300 hover:text-white transition-colors'>SignIn</li>
//                         <li onClick={handleSignOut} className='text-red-400 hover:text-white transition-colors'>SignOut</li>
//                         <li className='text-gray-300 hover:text-white transition-colors'>support@examnotesai.com</li>
//                     </ul>
//                 </div>
//             </div>
//             <div className='my-6 h-px bg-white/10'>
//                 <p className='text-center text-xs text-gray-500'>{new Date().getFullYear()} ExamNotes AI. All rights reserved.</p>
//             </div>
      
//     </MotionDiv>
//   )
// }

// export default Footer









import React from 'react'
import { motion } from 'motion/react'
import logo from '../assets/logo.png'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice.js'
import { server_URL } from '../App.jsx'

const MotionButton = motion.button
const MotionDiv    = motion.div

/* ─── Design Tokens (same as Auth + Navbar) ──────────────────── */
const T = {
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

function Footer() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    try {
      await axios.post(server_URL + '/api/auth/logout', {}, { withCredentials: true })
      dispatch(setUserData(null))
      navigate('/auth')
    } catch (error) {
      console.error('Error during sign out:', error)
    }
  }

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      style={{
        position: 'relative', zIndex: 10,
        margin: '96px 24px 24px',
        borderRadius: 18,
        background: 'rgba(255,255,255,0.82)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        border: `1px solid ${T.border}`,
        boxShadow: '0 4px 24px rgba(79,127,201,0.10)',
        padding: '36px 40px 0',
        overflow: 'hidden',
      }}
    >
      {/* Subtle tinted corner blobs inside footer */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 50% 80% at 100% 0%,   ${T.sky}44       0%, transparent 60%),
          radial-gradient(ellipse 35% 60% at 0%   100%, ${T.valleyYellow}44 0%, transparent 55%)
        `,
      }} />

      {/* Top accent bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: 3,
        background: `linear-gradient(90deg, ${T.harvest}, ${T.ocean}, ${T.mountain})`,
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 items-start'>

          {/* Brand column */}
          <MotionDiv
            whileHover={{ rotateX: 6, rotateY: -6 }}
            style={{ transformStyle: 'preserve-3d' }}
            className='flex flex-col gap-4 transform-gpu'
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: `linear-gradient(135deg, ${T.ocean}, ${T.mountain})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 4px 12px ${T.ocean}44`,
                overflow: 'hidden',
              }}>
                <img src={logo} alt="ExamNotes" style={{ width: 22, height: 22, objectFit: 'contain' }} />
              </div>
              <span style={{ fontSize: 17, fontWeight: 700, color: T.textPrimary, letterSpacing: '-0.02em' }}>
                Exam Notes{' '}
                <span style={{ color: T.ocean, fontSize: 13, fontWeight: 600 }}>AI</span>
              </span>
            </div>
            <p style={{ fontSize: 13, color: T.textSecondary, lineHeight: 1.7, maxWidth: 240 }}>
              ExamNotes AI helps students generate concise and accurate notes from their study materials from various sources.
            </p>
          </MotionDiv>

          {/* Quick Links */}
          <div style={{ textAlign: 'center' }}>
            <h3 style={{
              fontSize: 12, fontWeight: 700, letterSpacing: '0.07em',
              color: T.ocean, marginBottom: 16, textTransform: 'uppercase',
            }}>
              Quick Links
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <FooterLink label="Notes"   onClick={() => navigate('/notes')}   />
              <FooterLink label="History" onClick={() => navigate('/history')} />
              <FooterLink label="Pricing" onClick={() => navigate('/pricing')} />
            </ul>
          </div>

          {/* Support & Account */}
          <div style={{ textAlign: 'center' }}>
            <h3 style={{
              fontSize: 12, fontWeight: 700, letterSpacing: '0.07em',
              color: T.ocean, marginBottom: 16, textTransform: 'uppercase',
            }}>
              Support & Account
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <FooterLink label="Sign In"  onClick={() => navigate('/auth')} />
              <FooterLink label="Sign Out" onClick={handleSignOut} red />
              <FooterLink label="support@examnotesai.com" href="mailto:support@examnotesai.com" />
            </ul>
          </div>

        </div>

        {/* Divider + copyright */}
        <div style={{
          marginTop: 32,
          borderTop: `1px solid ${T.border}`,
          padding: '16px 0 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          <span style={{ fontSize: 11, color: T.textMuted }}>
            © {new Date().getFullYear()} ExamNotes AI. All rights reserved.
          </span>
          <span style={{
            fontSize: 10, fontWeight: 600,
            background: T.valleyYellow, color: T.harvest,
            padding: '2px 8px', borderRadius: 999,
            border: `1px solid ${T.harvest}33`,
          }}>
            v1.0
          </span>
        </div>
      </div>
    </MotionDiv>
  )
}

function FooterLink({ label, onClick, href, red }) {
  const [hovered, setHovered] = React.useState(false)

  const baseStyle = {
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'color 0.15s',
    color: hovered
      ? (red ? '#EF4444' : T.ocean)
      : (red ? '#EF4444' : T.textSecondary),
    textDecoration: 'none',
    display: 'block',
  }

  const props = {
    style: baseStyle,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
  }

  if (href) return <li><a href={href} {...props}>{label}</a></li>
  return <li onClick={onClick} {...props}>{label}</li>
}

export default Footer