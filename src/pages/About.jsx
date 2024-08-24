import React from 'react'
import {experiences, skills, education} from '../constants'
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component'
import 'react-vertical-timeline-component/style.min.css'
import CTA from '../components/CTA'

const About = () => {
  console.log(skills.imageUrl)
  return (
    <section className='max-container'>
      <h1 className='head-text'>
        Hi, I'm <span className='blue-gradient_text font-semibold drop-shadow'>
          Prachika Agarwal
          </span>
      </h1>
      <div className='mt-5 flex flex-col gap-3 text-slate-500'>
        <p>Software Engineer based in New York</p>
        <p>I am a Senior Solutions Architect with a strong background in data analysis, A/B testing, and frontend development. Holding a Master’s degree in Computer Science from NYU, I bring extensive experience across multiple domains. My expertise lies in crafting and optimizing business solutions, driving significant revenue growth, and leading innovative projects. I am proficient in Python, JavaScript, SwiftUI, and various cloud services.</p>
          <p>I was recently nominated for 32 under 32 Adweek Minnesota 2024</p>
      </div>
      <div className='py-10 flex flex-col'>
        <h3 className='subhead-text'> My Skills </h3>

        <div className='flex mt-16 flex-wrap gap-12'>
          {skills.map((skill) => (
              <div className='block-container w-20 h-20' key={skill.name}>
                <div className='btn-back rounded-xl' />
                <div className='btn-front rounded-xl flex justify-center items-center'>
                  <img
                    src={skill.imageUrl}
                    alt={skill.name}
                    className='w-1/2 h-1/2 object-contain'
                  />
                </div>
              </div>
            ))}
          </div>
      </div>

      <div className='py-16'>
        <div className='flex' style={{ justifyContent: 'space-between' }}>
          <h3 className='subhead-text'> Work Experience</h3>
          {/* <h3 className='subhead-text'> Education</h3> */}
        </div>
          <div className='mt-5 flex flex-col gap-3 text-slate-500'>
        </div>
        
        <div className='mt-12 flex'>
          <VerticalTimeline>
            {experiences.map((experience) => (
              <VerticalTimelineElement
                key={experience.company_name}
                date={experience.date}
                icon={<div className='flex justify-center items-center w-full h-full'>
                    <img
                      src={experience.icon}
                      alt={experience.company_name}
                      className='w-[80%] h-[80%] object-contain'
                    />
                  </div>}
                iconStyle={{
                  backgroundColor: experience.iconBg,
                }}
                contentStyle={{ 
                  borderBottom: '8px',
                  borderStyle: 'solid',
                  borderBottomColor: experience.iconBg,
                  boxShadow: 'none',
                }}
              >
                <div>
                  <h3 className='text-black text-xl font-poppins font-semibold'>
                    {experience.title}
                  </h3>
                  <p className='text-black-500 font-medium font-base' style={{margin:0}}>
                    {experience.company_name}
                  </p>
                </div>
                <ul className='my-5 list-disc ml-5 space-y-2'>
                  {experience.points.map((point,index) => (
                    <li key={`experience-poiny-${index}`} className='text-black-500/50 font-normal pl-1 text-small'>
                      {point}
                    </li>
                  ))}
                </ul>
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>

        {/* education */}
      </div>

      <div className='py-16'>
        <h3 className='subhead-text'> Education</h3>
        
        <div className='mt-12 flex'>
          <VerticalTimeline>
            {education.map((edu) => (
              <VerticalTimelineElement
                key={edu.school_name}
                date={edu.date}
                icon={<div className='flex justify-center items-center w-full h-full'>
                    <img
                      src={edu.icon}
                      alt={edu.school_name}
                      className='w-[80%] h-[80%] object-contain'
                    />
                  </div>}
                iconStyle={{
                  backgroundColor: edu.iconBg,
                }}
                contentStyle={{ 
                  borderBottom: '8px',
                  borderStyle: 'solid',
                  borderBottomColor: edu.iconBg,
                  boxShadow: 'none',
                }}
              >
                <div>
                  <h3 className='text-black text-xl font-poppins font-semibold'>
                    {edu.program}
                  </h3>
                  <p className='text-black-500 font-medium font-base' style={{margin:0}}>
                    {edu.school_name}
                  </p>
                </div>
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>
      </div>

      <hr className='border-blue-400'/>
      <CTA/>
    </section>
  )
}

export default About