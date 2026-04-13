import React from 'react'
import {motion} from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';


const MotionButton = motion.button;
const MotionDiv = motion.div;
const Motionh1 = motion.h1;
const MotionHeader = motion.header;
const MotionSpan = motion.span;





function Notes() {
  const navigate = useNavigate();
  const {credits} = useSelector((state) => state.user.userData);
  return (
    <div className='min-h-screen bg-linear-to-br from-gray-100 to-gray-200 px-6 py-8'>
        <MotionHeader
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className= 'mb-10 rounded-2xl border border-white/10 px-8 py-6 shadow-[0_20px_45px_rgba(0,0,0,0.7)] items-start flex md:items-center justify-between gap-4 flex-col md:flex-row'>
          <div onClick={() => navigate('/')} className='cursor-pointer'>  
            <h1 className='text-2xl font-bold bg-linear-to-br from-white via-gray-300 to-white bg-clip-text text-transparent'>
              ExamNotes AI
            </h1>
            <p>
              Your AI-powered study companion for efficient exam preparation.
            </p>
          </div>

          <div className='flex items-center gap-4'>
            <button onClick={() => navigate('/pricing ')}  className='flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border/white/20 text-white text-sm'>
            <span className='text-xl'>💎</span>
            <span>{credits}</span>
            <MotionSpan whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.2 }}
            className='ml-2 h-5 w-5 flex items-center justify-center rounded-full bg-white text-xs. font-bold'
            >+</MotionSpan>
            </button>


            <button onClick={() => navigate('/history')} className='px-4 py-3 rounded-full text-sm font-medium bg-white/10 border border-white/20 text-white hover:bg-white/20 transition flex items-center gap-2'>
             📝 Your Notes 
            </button>


          </div>
        </MotionHeader>
      Notes
    </div>
  )
}

export default Notes
