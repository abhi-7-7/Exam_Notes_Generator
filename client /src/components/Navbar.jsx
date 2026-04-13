// import React from 'react'
// import { AnimatePresence, motion } from 'motion/react'
// import logo from '../assets/logo.png'
// import { useDispatch, useSelector } from 'react-redux'
// import { useNavigate } from 'react-router-dom'
// import { useState } from 'react'
// import axios from 'axios'
// import { server_URL } from '../App'
// import { setUserData } from '../redux/userSlice.js'

// const MotionHeader = motion.header
// const MotionDiv   = motion.div
// const MotionButton = motion.button
// const MotionSpan = motion.span

// function Navbar() {
//     const { userData } = useSelector((state) => state.user);
//     const credit = userData?.credit;
//     const [showcredits, setShowCredits] = useState(false);
//     const [showprofile, setShowProfile] = useState(false);
//     const navigate = useNavigate();
//     const dispatch = useDispatch();
//     const handleSignOut = async () => {
//         try {
//             await axios.post(server_URL + "/api/auth/logout", {}, { withCredentials: true }); 
//           dispatch(setUserData(null));
//             navigate('/auth');
//         } catch (error) {
//           console.error("Error during sign out:", error);
//         }
//     }

//   return (
//     <MotionDiv 
//         initial={{ opacity: 0, y: -15 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className='relative z-20 mx-6 mt-6 rounded-2xl bg-linear-to-br from-black/90 via-black/80 to-black/90 backdrop-blur-2xl border border-white/10 shadow-[0_22px_55px_rgba(0,0,0,0.75)] flex items-center justify-between px-8 py-4'>
        
//         <div className='flex items-center gap-3'>
//             <img src={logo} alt="Examnotes" className='w-9 h-9'/>
//             <span className='text-lg hidden md:block font-semibold text-white'>
//                 ExamNotes<span className='text-sm text-gray-300 ml-3'>AI</span>
//             </span>
//         </div>


//         <div className='flex items-center gap-6 relative'>
//             <div className='relative'>
//                 <MotionDiv onClick={()=>{setShowCredits(!showcredits); setShowProfile(false);}}
//                 whileHover={{scale:1.07}}
//                 whileTap={{scale:0.97}}
//                 className='flex items-center gap-1 px-2 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm shadow-md cursor-pointer'>
//                     <span className='text-xl'>💎</span>
//                     <span>{credit}</span>
//                     <MotionSpan whileHover={{scale:1.3}}
//                     whileTap={{scale:0.97}}
//                     className='ml-2 h-5 w-5 flex items-center justify-center rounded-full bg-white text-black text-xs font-bold'>
//                         ＋
//                     </MotionSpan>
//                 </MotionDiv>

//                 <AnimatePresence>
//                 {showcredits &&
//                  <MotionDiv 
//                     initial={{ opacity: 0, y: -10 , scale:0.95}} 
//                     animate={{ opacity: 1, y: 10 , scale:1 }}
//                     exit={{ opacity: 0, y: -10 , scale:0.95 }}
//                     transition={{ duration: 0.4 }}
//                     className='absolute right-[-50px] mt-4 w-64 rounded-2xl bg-black/90 backdrop-blur-xl border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.7)] p-4 text-white'>
//                     <h4 className='font-semibold mb-2'>
//                         BUY Credits
//                     </h4>
//                     <p className='text-sm text-gray-300 mb-4'>
//                         Use credits to generate AI notes. 
//                     </p>
//                     <button onClick={()=>setShowCredits(false)}
//                     className='w-full py-2 rounded-lg bg-linear-to-r from-white to-gray-200 text-black font-semibold hover:opacity-90'>
//                         Buy More Credits
//                     </button>
//                 </MotionDiv>
//                 }   
//                 </AnimatePresence>
//             </div>

//             <div className='relative'>
//                 <MotionDiv onClick={()=>{setShowProfile(!showprofile); setShowCredits(false);}}
//                 whileHover={{scale:1.2}}
//                 whileTap={{scale:0.97}}
//                 className='flex items-center gap-1 px-2 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm shadow-md cursor-pointer'>
//                     <span className='text-lg'>{userData?.name?.slice(0,1)?.toUpperCase()}</span>
//                 </MotionDiv>
//                 <AnimatePresence>
//                 {showprofile &&
//                  <MotionDiv 
//                     initial={{ opacity: 0, y: -10 , scale:0.95}} 
//                     animate={{ opacity: 1, y: 10 , scale:1 }}
//                     exit={{ opacity: 0, y: -10 , scale:0.95 }}
//                     transition={{ duration: 0.4 }}
//                     className='absolute right-0 mt-4 w-52 rounded-2xl bg-black/90 backdrop-blur-xl border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.7)] p-4 text-white'>
                    
//                     <MenuItem text="History" onClick={()=>setShowProfile(false)}/>
//                     <div className='h-px bg-white/10 mx-3' />
//                     <MenuItem text="Sign Out" red  onClick={handleSignOut}/>



//                 </MotionDiv>
//                 }   
//                 </AnimatePresence>

//            </div>
            
//         </div>
//     </MotionDiv>
//   )
// }

// function MenuItem({onClick,text,red}){
//     return (
//         <div onClick={onClick} className={`w-full text left px-5 py-3 text-sm transition-colors rounded ${red ? 'text-red-400 hover:bg-red-500/10' : 'text-gray-200 hover:bg-white/10'}`}>
//             {text}
//         </div>
//     )
// }

// export default Navbar;




import React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import logo from '../assets/logo.png'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import { server_URL } from '../App'
import { setUserData } from '../redux/userSlice.js'

const MotionDiv    = motion.div
const MotionSpan   = motion.span

/* ─── Design Tokens (same as Auth) ──────────────────────────── */
const T = {
  card:          '#FFFFFF',
  border:        '#E2E8F0',
  ocean:         '#4F7FC9',
  sky:           '#B6CBE3',
  harvest:       '#2F9E8F',
  valleyYellow:  '#E6DFAF',
  mountain:      '#9B59B6',
  summit:        '#AFC6D9',
  textPrimary:   '#1E293B',
  textSecondary: '#475569',
  textMuted:     '#94A3B8',
}

function Navbar() {
  const { userData }  = useSelector((state) => state.user)
  const credit        = userData?.credit
  const [showcredits, setShowCredits] = useState(false)
  const [showprofile, setShowProfile] = useState(false)
  const navigate  = useNavigate()
  const dispatch  = useDispatch()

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
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        position: 'relative', zIndex: 20,
        margin: '24px 24px 0',
        borderRadius: 18,
        background: 'rgba(255,255,255,0.82)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        border: `1px solid ${T.border}`,
        boxShadow: '0 4px 24px rgba(79,127,201,0.10)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 32px',
      }}
    >
      {/* ── Logo ─────────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: `linear-gradient(135deg, ${T.ocean}, ${T.mountain})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 4px 12px ${T.ocean}44`,
          overflow: 'hidden',
        }}>
          <img src={logo} alt="ExamNotes" style={{ width: 22, height: 22, objectFit: 'contain' }} />
        </div>
        <span style={{ fontSize: 17, fontWeight: 700, color: T.textPrimary, letterSpacing: '-0.02em' }}
          className='hidden md:block'>
          ExamNotes
          <span style={{ fontSize: 12, color: T.ocean, marginLeft: 6, fontWeight: 600 }}>AI</span>
        </span>
      </div>

      {/* ── Right controls ───────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, position: 'relative' }}>

        {/* Credits pill */}
        <div style={{ position: 'relative' }}>
          <MotionDiv
            onClick={() => { setShowCredits(!showcredits); setShowProfile(false) }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 14px', borderRadius: 999,
              background: T.valleyYellow,
              border: `1.5px solid ${T.harvest}44`,
              color: T.harvest,
              fontSize: 13, fontWeight: 600,
              boxShadow: `0 3px 10px ${T.harvest}22`,
              cursor: 'pointer', userSelect: 'none',
            }}
          >
            <span style={{ fontSize: 16 }}>💎</span>
            <span>{credit}</span>
            <MotionSpan
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.97 }}
              style={{
                marginLeft: 4,
                width: 20, height: 20,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: '50%',
                background: T.harvest,
                color: '#FFFFFF',
                fontSize: 14, fontWeight: 700, lineHeight: 1,
              }}
            >＋</MotionSpan>
          </MotionDiv>

          {/* Credits dropdown */}
          <AnimatePresence>
            {showcredits && (
              <MotionDiv
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 10, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                style={{
                  position: 'absolute', right: -50, marginTop: 16,
                  width: 240, borderRadius: 18,
                  background: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: `1px solid ${T.border}`,
                  boxShadow: '0 16px 48px rgba(0,0,0,0.12)',
                  padding: 18,
                }}
              >
                {/* Small accent top bar */}
                <div style={{
                  height: 3, borderRadius: 99,
                  background: `linear-gradient(90deg, ${T.harvest}, ${T.ocean})`,
                  marginBottom: 14,
                }} />

                <h4 style={{ fontWeight: 700, color: T.textPrimary, marginBottom: 6, fontSize: 14 }}>
                  Buy Credits
                </h4>
                <p style={{ fontSize: 12, color: T.textSecondary, marginBottom: 16, lineHeight: 1.6 }}>
                  Use credits to generate AI notes instantly.
                </p>
                <button
                  onClick={() => { setShowCredits(false); navigate('/pricing'); }}
                  style={{
                    width: '100%', padding: '9px 0', borderRadius: 10,
                    background: `linear-gradient(135deg, ${T.ocean}, ${T.mountain})`,
                    color: '#FFFFFF', fontWeight: 600, fontSize: 13,
                    border: 'none', cursor: 'pointer',
                    boxShadow: `0 4px 14px ${T.ocean}44`,
                  }}
                >
                  Buy More Credits
                </button>
              </MotionDiv>
            )}
          </AnimatePresence>
        </div>

        {/* Profile avatar */}
        <div style={{ position: 'relative' }}>
          <MotionDiv
            onClick={() => { setShowProfile(!showprofile); setShowCredits(false) }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.97 }}
            style={{
              width: 36, height: 36,
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${T.ocean}, ${T.mountain})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#FFFFFF', fontWeight: 700, fontSize: 15,
              boxShadow: `0 4px 14px ${T.ocean}44`,
              cursor: 'pointer', userSelect: 'none',
              border: `2px solid ${T.sky}`,
            }}
          >
            {userData?.name?.slice(0, 1)?.toUpperCase()}
          </MotionDiv>

          {/* Profile dropdown */}
          <AnimatePresence>
            {showprofile && (
              <MotionDiv
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 10, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                style={{
                  position: 'absolute', right: 0, marginTop: 16,
                  width: 200, borderRadius: 18,
                  background: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: `1px solid ${T.border}`,
                  boxShadow: '0 16px 48px rgba(0,0,0,0.12)',
                  padding: '8px 0',
                  overflow: 'hidden',
                }}
              >
                {/* User name header */}
                <div style={{
                  padding: '10px 16px 12px',
                  borderBottom: `1px solid ${T.border}`,
                  marginBottom: 4,
                }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: T.textPrimary }}>
                    {userData?.name}
                  </div>
                  <div style={{ fontSize: 11, color: T.textMuted, marginTop: 2 }}>
                    {userData?.email}
                  </div>
                </div>

                <MenuItem text="History"  onClick={() => { setShowProfile(false); navigate('/history'); }} />
                <div style={{ height: 1, background: T.border, margin: '4px 12px' }} />
                <MenuItem text="Sign Out" onClick={handleSignOut} red />
              </MotionDiv>
            )}
          </AnimatePresence>
        </div>

      </div>
    </MotionDiv>
  )
}

function MenuItem({ onClick, text, red }) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: '9px 16px',
        fontSize: 13,
        fontWeight: 500,
        color: red ? '#EF4444' : T.textSecondary,
        borderRadius: 8,
        margin: '2px 6px',
        cursor: 'pointer',
        transition: 'background 0.15s, color 0.15s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = red ? '#FEF2F2' : T.sky + '55'
        e.currentTarget.style.color = red ? '#EF4444' : T.ocean
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'transparent'
        e.currentTarget.style.color = red ? '#EF4444' : T.textSecondary
      }}
    >
      {text}
    </div>
  )
}

export default Navbar