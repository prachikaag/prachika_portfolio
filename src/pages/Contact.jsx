import React, { Suspense, useState } from 'react'
import { useEffect, useRef } from "react";
import emailjs from "@emailjs/browser"
import { Canvas } from '@react-three/fiber'
import Fox from '../models/Fox'
import Loader from '../components/Loader';
import  useAlert from '../hooks/useAlert';
import Alert from '../components/Alert';
import linkedinIcon from '../assets/icons/linkedin.svg';

const Contact = () => {
  const formRef = useRef(null)
  const [form, setForm] = useState({ name:'', email:'', message:''})
  const [isLoading, setIsLoading] = useState(false)
  const [currentAnimation, setCurrentAnimation] = useState("idle")

  const {alert, showAlert, hideAlert} = useAlert()

  const handleChange = (e)=>{
    setForm({...form, [e.target.name]: e.target.value})
  }

  const handleFocus = ()=>{setCurrentAnimation("walk")}
  const handleBlur = ()=>{setCurrentAnimation("idle")}
  
  const handleSubmit = (e)=>{
    e.preventDefault()
    setIsLoading(true)
    setCurrentAnimation("hit")

    console.log( import.meta.env.VITE_APP_EMAILJS_SERVICE_ID)
    emailjs.send(
      import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
      {
        from_name: form.name,
        to_name: "Prachika Agarwal",
        from_email: form.email,
        to_email: "prachi11j@gmail.com",
        message: form.message
      },
      import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
    ).then(()=>{
      setIsLoading(false);
        showAlert({
          show: true,
          text: "Thank you for your message 😃",
          type: "success",
        });

        setTimeout(() => {
          hideAlert(false);
          setCurrentAnimation("idle");
          setForm({
            name: "",
            email: "",
            message: "",
          });
        }, [3000]);
      },
      (error) => {
        setIsLoading(false);
        console.error(error);
        setCurrentAnimation("idle");

        showAlert({
          show: true,
          text: "I didn't receive your message 😢",
          type: "danger",
    })
  })
}

  return (
    <section className='relative flex lg:flex-row flex-col max-container'>
      {alert.show && <Alert {...alert}/>}
      {/* <Alert text="test"/> */}
      <div className='flex-1 min-w-[50%] flex flex-col'>
          <div className='flex items-center'>
            <h1 className='head-text w-1/2 gap-3'>
            Get in Touch
            </h1>
            <div className='btn flex items-center gap-3' style={{ width: 'auto', maxWidth: 'max-content' }}>
              <img src={linkedinIcon} className='h-10 w-10'/>
              <a href='https://www.linkedin.com/in/prachika-agarwal/' target='_blank'> <h1>Follow me on Linkedin</h1></a>
            </div>
          </div>
          <div
            className='flex flex-col lg:flex-row gap-7 lg:gap-14 mt-14'
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className='w-full flex flex-col gap-7 mt-14'
            >
              <label className='text-black-500 font-semibold'>
                Name
                <input
                  type='text'
                  name='name'
                  className='input'
                  placeholder='John'
                  required
                  value={form.name}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </label>
              <label className='text-black-500 font-semibold'>
                Email
                <input
                  type='email'
                  name='email'
                  className='input'
                  placeholder='John@gmail.com'
                  required
                  value={form.email}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </label>
              <label className='text-black-500 font-semibold'>
                Your Message
                <textarea
                  name='message'
                  rows='4'
                  className='textarea'
                  placeholder='Write your thoughts here...'
                  value={form.message}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </label>

              <button
                type='submit'
                disabled={isLoading}
                className='btn'
                onFocus={handleFocus}
                onBlur={handleBlur}
              >
                {isLoading ? "Sending..." : "Submit"}
              </button>
            </form>
            <div className='lg:1-1/2 w-full lg:h-auto md:h-[550px] h-[350px]'>
              <Canvas
                camera={{ 
                  position: [0, 0, 5], 
                  fov:75, 
                  near:0.1, 
                  far:1000}}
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