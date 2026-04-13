// import React from 'react'
// import Navbar from '../components/Navbar.jsx'
// import { motion } from 'motion/react'
// import img from '../assets/hero.png'
// import Footer from '../components/Footer.jsx'
// import { useNavigate } from 'react-router-dom'


// const MotionHeader = motion.header
// const MotionDiv   = motion.div
// const MotionButton = motion.button
// const Motionh1 = motion.h1
// const Motionp = motion.p


// function Home() {
//   const navigate = useNavigate();
//   return (
//     <div className='min-h-screen overflow-hidden bg-white text-black'>
//       <Navbar />
//       {/* top */}
//       <section className='max-w-7xl mx-auto px-8 pt-32 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center'>
//         <div>
//           <MotionDiv
//             initial={{ opacity: 0, x: -60 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//             whileHover={{rotateX: 6, rotateY: -6}}
//             className='transform-gpu'
//             style={{transformStyle: 'preserve-3d'}}
//           >
//             <Motionh1 
//             className='text-5xl lg:text-6xl font-extrabold leading-tight bg-linear-to-br from-black/90 via-black/60 to-black/90 bg-clip-text text-transparent'
//             whileHover={{y: -9}}
//             style={{
//               textShadow: '0 18px 40px rgba(0, 0, 0, 0.25)',
//               transform: 'translateZ(40px)',
//             }}
//             >
//               Create Smart <br /> AI Notes in Seconds

//             </Motionh1>

//             <Motionp 
//             whileHover={{y:-4}}
//             className='mt-6 max-w-xl text-lg bg-linear-to-br from-gray-700 via-gray500/80 to-gray700 bg-clip-text text-transparent'
//             style={{
//               textShadow: '0 18px 40px rgba(0, 0, 0, 0.25)',
//               transform: 'translateZ(40px)',
//             }}
//             >Generate Exam-Focused notes, project summaries, and more with our AI-powered note generator. Say goodbye to manual note-taking and hello to efficient, organized study materials. Try it now and ace your exams effortlessly!
//             </Motionp>

//             <MotionButton
//             onClick={()=>navigate("/notes")}
//                 whileHover={{ y: -10, rotateX: 8, rotateY: -8, scale: 1.07 }}
//                 whileTap={{ scale: 0.97 }}
//                 transition={{ type: 'spring', stiffness: 200, damping: 18 }}
//                 className='mt-10 rounded-xl flex items-center font-semibold text-base'
//                 style={{
//                   background: '#FFFFFF',
//                   color: '#1E293B',
//                   border: '1.5px solid #E2E8F0',
//                   boxShadow: '0 4px 18px rgba(0,0,0,0.10)',
//                   cursor: 'pointer',
//                   overflow: 'hidden',
//                   padding: 0,
//                 }}
//               >
//                 {/* Coloured left stripe accent */}
//                 <span style={{
//                   display: 'flex', alignItems: 'center', justifyContent: 'center',
//                   width: 54, height: 54, flexShrink: 0,
//                   background: 'linear-gradient(160deg, #B6CBE3, #AFC6D9)',
//                   borderRight: '1px solid #E2E8F0',
//                 }}>
                  
//                   <span style={{
//                     display: 'flex', alignItems: 'center', justifyContent: 'center',
//                     width: 32, height: 32,
//                     background: '#FFFFFF',
//                     borderRadius: '50%',
//                     boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
//                   }}>🚀

//                   </span>
//                 </span>
//                 <span style={{ padding: '0 22px', whiteSpace: 'nowrap' }}>
//                   Get Started
//                 </span>
//             </MotionButton>

//           </MotionDiv>
//         </div>


//         <div>
//           <MotionDiv
//           initial={{ opacity: 0, x: 60 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8 }}
//           whileHover={{y: -12, rotateX: 8, rotateY: -8, scale: 1.05}}
//           className='transform-gpu'
//           style={{transformStyle: "preserve-3d"}}>

//             <div className='overflow-hidden'>
//                 <img src={img} alt="AI Notes" style={{transform: "translateZ(35px)"}} />
//             </div>

            

//           </MotionDiv>
//         </div>
//       </section>

//       {/* bottom */}
//       <section className='max-w-6xl mx-auto px-8 py-32 grid grid-cols-1 md:grid-cols-4 gap-10'>
//         <Feature icon = "📘" title="Exam Notes" description="High-quality, AI-generated notes tailored for your exams." accent="#B6CBE3" accentBg="#AFC6D9" />
//         <Feature icon = "📝" title="Project Summaries" description="Concise, AI-generated summaries for your projects." accent="#B6CBE3" accentBg="#AFC6D9" />
//         <Feature icon = "📊" title="Diagrams" description="Visual representations of complex concepts" accent="#B6CBE3" accentBg="#AFC6D9" />
//         <Feature icon = "📄" title="PDF Downloads" description="Download high-quality, AI-generated notes in PDF format." accent="#B6CBE3" accentBg="#AFC6D9" />
//       </section>

//       <Footer />
//     </div>
//   )
// }


// function Feature({ icon, title, description, accent, accentBg }) {
//   return (
//     <MotionDiv
//       whileHover={{ y: -12, rotateX: 8, rotateY: -8, scale: 1.05 }}
//       transition={{ type: 'spring', stiffness: 200, damping: 18 }}
//       className='relative rounded-3xl p-6'
//       style={{
//         background: 'rgba(255,255,255,0.80)',
//         backdropFilter: 'blur(12px)',
//         WebkitBackdropFilter: 'blur(12px)',
//         border: '1px solid #E2E8F0',
//         boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
//         transformStyle: 'preserve-3d',
//         cursor: 'default',
//         overflow: 'hidden',
//       }}
//     >
//       {/* Soft accent wash */}
//       <div style={{
//         position: 'absolute', inset: 0, borderRadius: 24,
//         background: `linear-gradient(135deg, ${accentBg}99, transparent)`,
//         opacity: 0.45, pointerEvents: 'none',
//       }} />

//       <div className='relative z-10' style={{ transform: 'translateZ(30px)' }}>
//         <div style={{
//           display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
//           width: 46, height: 46,
//           background: accentBg, borderRadius: 12,
//           marginBottom: 14, fontSize: 22,
//           border: `1.5px solid ${accent}44`,
//           boxShadow: `0 3px 10px ${accent}22`,
//         }}>
//           {icon}
//         </div>
//         <h3 className='text-base font-semibold mb-1' style={{ color: '#1E293B' }}>{title}</h3>
//         <p className='text-sm leading-relaxed'       style={{ color: '#475569' }}>{description}</p>
//       </div>
//     </MotionDiv>
//   )
// }


// export default Home







import React from 'react'
import Navbar from '../components/Navbar.jsx'
import { motion } from 'motion/react'
import img from '../assets/hero.png'
import Footer from '../components/Footer.jsx'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

const MotionDiv    = motion.div
const MotionButton = motion.button
const Motionh1     = motion.h1
const Motionp      = motion.p

/* ─── Design Tokens ─────────────────────────────────────────── */
const T = {
  bgMain:        '#F5F7FB',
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
  { icon: '📘', title: 'Exam Notes',        description: 'High-quality, AI-generated notes tailored for your exams.',            accent: T.ocean,    accentBg: T.sky           },
  { icon: '📝', title: 'Project Summaries', description: 'Concise, AI-generated summaries for your projects.',                   accent: T.harvest,  accentBg: T.valleyYellow  },
  { icon: '📊', title: 'Diagrams',          description: 'Visual representations of complex concepts.',                          accent: T.mountain, accentBg: T.summit        },
  { icon: '📄', title: 'PDF Downloads',     description: 'Download high-quality, AI-generated notes in PDF format.',            accent: T.desert,   accentBg: T.sandy         },
]

function Home() {
  const navigate = useNavigate()
  const { userData } = useSelector((state) => state.user)

  const stats = [
    [`${userData?.credit ?? 0}`, 'Credits Left'],
    [`${userData?.notes?.length ?? 0}`, 'Notes Saved'],
    [userData?.createdAt ? new Date(userData.createdAt).getFullYear() : '-', 'Member Since'],
  ]

  return (
    <div style={{ minHeight: '100vh', overflow: 'hidden', background: T.bgMain, color: T.textPrimary, filter: 'saturate(90%)' }}>

      {/* ── Rich layered background ────────────────────────── */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        background: `
          radial-gradient(ellipse 75% 55% at 88% -5%,  ${T.sky}77        0%, transparent 60%),
          radial-gradient(ellipse 50% 45% at -5% 92%,  ${T.valleyYellow}66 0%, transparent 55%),
          radial-gradient(ellipse 38% 32% at 50% 48%,  ${T.summit}22      0%, transparent 65%),
          radial-gradient(ellipse 28% 24% at 92% 72%,  ${T.sandy}44       0%, transparent 55%)
        `,
      }} />
      {/* Diagonal stripe texture */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        backgroundImage: `repeating-linear-gradient(
          -45deg, transparent, transparent 28px,
          rgba(79,127,201,0.025) 28px, rgba(79,127,201,0.025) 29px
        )`,
      }} />
      {/* Blurred orbs */}
      <div style={{ position:'fixed', pointerEvents:'none', zIndex:0, top:'6%',  right:'10%', width:340, height:340, borderRadius:'50%', background:`radial-gradient(circle, ${T.sky}44 0%, transparent 70%)`,          filter:'blur(45px)' }} />
      <div style={{ position:'fixed', pointerEvents:'none', zIndex:0, bottom:'8%', left:'4%',  width:280, height:280, borderRadius:'50%', background:`radial-gradient(circle, ${T.valleyYellow}55 0%, transparent 70%)`, filter:'blur(38px)' }} />
      <div style={{ position:'fixed', pointerEvents:'none', zIndex:0, top:'42%', left:'36%',  width:200, height:200, borderRadius:'50%', background:`radial-gradient(circle, ${T.summit}33 0%, transparent 70%)`,        filter:'blur(32px)' }} />
      {/* Warm overlay */}
      <div style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:0, backgroundColor:'rgba(255,244,230,0.22)', mixBlendMode:'multiply' }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar />

        {/* ── HERO ──────────────────────────────────────────── */}
        <section className='max-w-7xl mx-auto px-8 pt-28 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center'>

          {/* Left copy */}
          <MotionDiv
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            whileHover={{ rotateX: 6, rotateY: -6 }}
            className='transform-gpu'
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Eyebrow */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: T.sky, color: T.ocean,
              padding: '5px 14px', borderRadius: 999,
              fontSize: 12, fontWeight: 700, marginBottom: 22,
              border: `1px solid ${T.ocean}33`, letterSpacing: '0.05em',
            }}>
              ✨ AI-POWERED NOTE GENERATOR
            </div>

            <Motionh1
              whileHover={{ y: -9 }}
              style={{ transform: 'translateZ(40px)', letterSpacing: '-0.03em' }}
              className='text-5xl lg:text-6xl font-extrabold leading-tight'
            >
              <span style={{ color: T.textPrimary }}>Create </span>
              <span style={{
                background: `linear-gradient(135deg, ${T.ocean}, ${T.mountain})`,
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>Smart</span>
              <span style={{ color: T.textPrimary }}> AI<br />Notes in Seconds</span>
            </Motionh1>

            <Motionp
              whileHover={{ y: -4 }}
              style={{ transform: 'translateZ(40px)', color: T.textSecondary, lineHeight: 1.75, marginTop: 20, maxWidth: 480, fontSize: 16 }}
            >
              Generate exam-focused notes, project summaries, and more with our AI-powered note generator. Say goodbye to manual note-taking and hello to efficient, organized study materials.
            </Motionp>

            {/* Stats row */}
            <div style={{ display:'flex', gap:24, marginTop:28, marginBottom:4 }}>
              {stats.map(([val, lbl]) => (
                <div key={lbl} style={{ textAlign:'center' }}>
                  <div style={{ fontSize:20, fontWeight:800, color: T.ocean }}>{val}</div>
                  <div style={{ fontSize:11, color: T.textMuted, marginTop:2 }}>{lbl}</div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <MotionButton
              onClick={() => navigate('/notes')}
              whileHover={{ y: -10, rotateX: 8, rotateY: -8, scale: 1.07 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18 }}
              className='mt-8 rounded-xl flex items-center font-semibold text-base'
              style={{
                background: '#FFFFFF', color: T.textPrimary,
                border: `1.5px solid ${T.border}`,
                boxShadow: '0 4px 18px rgba(0,0,0,0.10)',
                cursor: 'pointer', overflow: 'hidden', padding: 0,
              }}
            >
              <span style={{
                display:'flex', alignItems:'center', justifyContent:'center',
                width:54, height:54, flexShrink:0,
                background: `linear-gradient(160deg, ${T.sky}, ${T.summit})`,
                borderRight: `1px solid ${T.border}`,
              }}>
                <span style={{
                  display:'flex', alignItems:'center', justifyContent:'center',
                  width:32, height:32, background:'#FFFFFF',
                  borderRadius:'50%', boxShadow:'0 2px 8px rgba(0,0,0,0.12)',
                }}>🚀</span>
              </span>
              <span style={{ padding:'0 22px', whiteSpace:'nowrap' }}>Get Started</span>
            </MotionButton>
          </MotionDiv>

          {/* Right image */}
          <MotionDiv
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -12, rotateX: 8, rotateY: -8, scale: 1.04 }}
            className='transform-gpu'
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Frosted card wrapping the hero image */}
            <div style={{
              borderRadius: 24,
              background: 'rgba(255,255,255,0.70)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              border: `1px solid ${T.border}`,
              boxShadow: `0 20px 60px rgba(79,127,201,0.15), 0 6px 20px rgba(0,0,0,0.06)`,
              overflow: 'hidden',
              padding: 16,
            }}>
              {/* Mini toolbar strip for realism */}
              <div style={{
                display:'flex', alignItems:'center', gap:6,
                marginBottom:12, paddingBottom:10,
                borderBottom:`1px solid ${T.border}`,
              }}>
                {['#EF4444','#F59E0B','#22C55E'].map(c => (
                  <div key={c} style={{ width:10, height:10, borderRadius:'50%', background:c }} />
                ))}
                <div style={{
                  flex:1, height:22, borderRadius:6,
                  background:T.bgMain, marginLeft:8,
                  display:'flex', alignItems:'center', paddingLeft:10,
                }}>
                  <span style={{ fontSize:10, color:T.textMuted }}>examnotesai.com/notes</span>
                </div>
              </div>
              <img src={img} alt="AI Notes" style={{ width:'100%', borderRadius:12, display:'block', transform:'translateZ(35px)' }} />
            </div>
          </MotionDiv>

        </section>

        {/* ── DIVIDER LABEL ─────────────────────────────────── */}
        <div style={{ textAlign:'center', marginTop:80, marginBottom:8 }}>
          <div style={{
            display:'inline-flex', alignItems:'center', gap:10,
            color: T.textMuted, fontSize:12, letterSpacing:'0.08em', fontWeight:600, textTransform:'uppercase'
          }}>
            <div style={{ width:40, height:1, background: T.border }} />
            Everything you need to ace your exams
            <div style={{ width:40, height:1, background: T.border }} />
          </div>
        </div>

        {/* ── FEATURES ──────────────────────────────────────── */}
        <section className='max-w-6xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-8'>
          {features.map((f) => (
            <Feature key={f.title} {...f} />
          ))}
        </section>

        {/* ── CTA BANNER ────────────────────────────────────── */}
        <section className='max-w-4xl mx-auto px-8 mb-4'>
          <MotionDiv
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{
              borderRadius: 24,
              background: `linear-gradient(135deg, ${T.ocean}18, ${T.mountain}18)`,
              border: `1px solid ${T.ocean}33`,
              padding: '40px 48px',
              textAlign: 'center',
              backdropFilter: 'blur(12px)',
              boxShadow: `0 8px 32px ${T.ocean}18`,
              position: 'relative', overflow: 'hidden',
            }}
          >
            {/* Background shimmer */}
            <div style={{
              position:'absolute', inset:0, pointerEvents:'none',
              background:`radial-gradient(ellipse 60% 80% at 50% 50%, ${T.sky}33 0%, transparent 70%)`,
            }} />
            <div style={{ position:'relative', zIndex:1 }}>
              <div style={{ fontSize:36, marginBottom:12 }}>🎓</div>
              <h2 style={{ fontSize:26, fontWeight:800, color:T.textPrimary, letterSpacing:'-0.02em', marginBottom:10 }}>
                Ready to study smarter?
              </h2>
              <p style={{ color:T.textSecondary, fontSize:15, lineHeight:1.7, maxWidth:440, margin:'0 auto 24px' }}>
                Join thousands of students already using ExamNotes AI to create better notes in less time.
              </p>
              <MotionButton
                onClick={() => navigate('/notes')}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type:'spring', stiffness:200, damping:18 }}
                style={{
                  background: `linear-gradient(135deg, ${T.ocean}, ${T.mountain})`,
                  color: '#FFFFFF', border: 'none',
                  padding: '12px 32px', borderRadius: 12,
                  fontSize: 15, fontWeight: 700, cursor: 'pointer',
                  boxShadow: `0 8px 28px ${T.ocean}44`,
                }}
              >
                Start for Free — 50 Credits Included
              </MotionButton>
              <p style={{ marginTop:12, fontSize:12, color:T.textMuted }}>No credit card required · Instant access</p>
            </div>
          </MotionDiv>
        </section>

        <Footer />
      </div>
    </div>
  )
}

function Feature({ icon, title, description, accent, accentBg }) {
  return (
    <MotionDiv
      whileHover={{ y: -12, rotateX: 8, rotateY: -8, scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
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
      <div style={{
        position:'absolute', inset:0, borderRadius:24,
        background:`linear-gradient(135deg, ${accentBg}99, transparent)`,
        opacity:0.45, pointerEvents:'none',
      }} />
      <div className='relative z-10' style={{ transform:'translateZ(30px)' }}>
        <div style={{
          display:'inline-flex', alignItems:'center', justifyContent:'center',
          width:46, height:46, background:accentBg, borderRadius:12,
          marginBottom:14, fontSize:22,
          border:`1.5px solid ${accent}44`,
          boxShadow:`0 3px 10px ${accent}22`,
        }}>
          {icon}
        </div>
        <h3 style={{ fontSize:15, fontWeight:700, color:'#1E293B', marginBottom:6 }}>{title}</h3>
        <p  style={{ fontSize:13, lineHeight:1.65, color:'#475569' }}>{description}</p>
      </div>
    </MotionDiv>
  )
}

export default Home