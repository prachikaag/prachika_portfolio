import React, { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Fox from '../models/Fox'
import Loader from '../components/Loader';
import linkedinIcon from '../assets/icons/linkedin.svg';

const EMAIL = "prachi11j@gmail.com"
const LINKEDIN = "https://www.linkedin.com/in/prachika-agarwal/"

const Contact = () => {
  const [currentAnimation, setCurrentAnimation] = useState("idle")

  const linkProps = {
    target: "_blank",
    rel: "noopener noreferrer",
    className: "btn flex items-center justify-center gap-3",
    onMouseEnter: () => setCurrentAnimation("walk"),
    onMouseLeave: () => setCurrentAnimation("idle"),
    onFocus: () => setCurrentAnimation("walk"),
    onBlur: () => setCurrentAnimation("idle"),
  }

  return (
    <section className='relative flex lg:flex-row flex-col max-container'>
      <div className='flex-1 min-w-[50%] flex flex-col'>
        <h1 className='head-text'>Get in Touch</h1>
        <div className='flex flex-col lg:flex-row gap-7 lg:gap-14 mt-14'>
          <div className='w-full flex flex-col gap-7 mt-14'>
            <p className='text-slate-500 text-lg'>
              Have a question, an opportunity, or just want to say hi? Reach out by email or connect with me on LinkedIn.
            </p>
            <a href={`mailto:${EMAIL}`} {...linkProps}>
              <svg viewBox='0 0 24 24' className='h-7 w-7' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
                <rect x='2' y='4' width='20' height='16' rx='2' />
                <path d='m22 6-10 7L2 6' />
              </svg>
              <span>Email me · {EMAIL}</span>
            </a>
            <a href={LINKEDIN} {...linkProps}>
              <img src={linkedinIcon} alt='' className='h-8 w-8' />
              <span>Connect on LinkedIn</span>
            </a>
          </div>
          <div className='lg:1-1/2 w-full lg:h-auto md:h-[550px] h-[350px]'>
            <Canvas
              camera={{
                position: [0, 0, 5],
                fov: 75,
                near: 0.1,
                far: 1000}}
            >
              <directionalLight intensity={2.5} position={[0,0,1]}/>
              <ambientLight intensity={0.5}/>
              <Suspense fallback={<Loader/>}>
                <Fox
                  position={[0.5,0.35,0]}
                  scale={[0.5,0.5,0.5]}
                  rotation={[12.6,-0.5,0]}
                  currentAnimation={currentAnimation}
                />
              </Suspense>
            </Canvas>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
