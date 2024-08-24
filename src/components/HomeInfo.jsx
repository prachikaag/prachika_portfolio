import React from 'react'
import { Link } from 'react-router-dom'
import {arrow} from '../assets/icons'

const InfoBox = ({text, link, btnText})=>(
    <div className='info-box'>
        <p className='font-medium sm:text-xl text-center'> {text} </p>
        <Link to={link} className="neo-brutalism-white neo-btn">
            {btnText}
            <img src={arrow} className="w-4 h-4 object-contain"/>
        </Link>
    </div>
)

const renderContent = {
    1:(
        <h1 className='sm:text-xl sm:leading-snug text-center neo-brutalism-blue py-4 px-8 text-white mx-5'>
            Hi, I am <span className='font-semibold'>Prachika Agarwal</span><br/>
            A Software Engineer from New York
        </h1>
    ),
    2:(
        <InfoBox 
            text = "Worked with many companies" link = "/about" btnText = 'Learn More'
        />
    ),
    3:(
        <InfoBox 
            text = "Here Are my projects with github repo links" link = "/projects" btnText = 'Learn More'
        />
    ),
    4:(
        <InfoBox 
            text = "conatct me via email/linkedin preffered" link = "/contact" btnText = 'Learn More'
        />
    )
}



const HomeInfo = ({currentStage}) => {
    console.log("RD",renderContent[currentStage])
  return renderContent[currentStage] || null
}

export default HomeInfo