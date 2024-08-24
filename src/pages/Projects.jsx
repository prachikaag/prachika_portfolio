import { Link } from "react-router-dom";

import CTA from '../components/CTA'
import { projects } from "../constants";
import { arrow } from "../assets/icons";

const Projects = () => {
  console.log(projects.map((project) => (project.theme)))
  return (
    <section className='max-container'>
      <h1 className='head-text'>
        My <span className='blue-gradient_text font-semibold drop-shadow'>
          Projects
          </span>
      </h1>
      <div className='mt-5 flex flex-col gap-3 text-slate-500'>
        <p>Software Engineer based in New York</p>
      </div>
      <div className='flex flex-wrap my-20 gap-16'>
      {projects.map((project) => (
          <div className='lg:w-[400px] w-full' key={project.name}>
            <div className='block-container w-12 h-12'>
              <div className={`btn-back rounded-xl ${project.theme}`} />
              <div className='btn-front rounded-xl flex justify-center items-center'>
                <img
                  src={project.iconUrl}
                  alt='threads'
                  className='w-1/2 h-1/2 object-contain'
                />
              </div>
            </div>

            <div className='mt-5 flex flex-col'>
              <h4 className='text-2xl font-poppins font-semibold'>
                {project.name}
              </h4>
              <p className='mt-2 text-slate-500'>{project.description}</p>
              <div className="flex" style={{ justifyContent: 'space-between', alignItems: 'center'}}>
                {project.liveLink && (
                  <div className='mt-5 flex items-center gap-2 font-poppins'>
                    <Link
                      to={project.liveLink}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='font-semibold text-blue-600'
                    >
                      Live Link
                    </Link>
                    <img
                      src={arrow}
                      alt='arrow'
                      className='w-4 h-4 object-contain'
                    />
                  </div>
                )}
                {project.githubLink && (
                  <div className='mt-5 flex items-center gap-2 font-poppins'>
                    <Link
                      to={project.githubLink}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='font-semibold text-blue-600'
                    >
                      Github Link
                    </Link>
                    <img
                      src={arrow}
                      alt='arrow'
                      className='w-4 h-4 object-contain'
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <hr className='border-slate-200' />

      <CTA />
    </section>
  )
}

export default Projects