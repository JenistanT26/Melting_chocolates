import React from 'react'
import logo from '../assets/images/logo.png'
import Gift from '../assets/images/colored-gift.gif'

import {useGSAP} from '@gsap/react'
import gsap from 'gsap'

const Header = () => {

  useGSAP(()=>{
    gsap.from('header',{
      y:'-25%',
      opacity:0
    })
  })

  return (
   <>
    <header className='sticky top-0 z-20 flex items-stretch justify-between gap-5 max-w-7xl m-auto p-6'>
      <div className='flex items-center justify-between rounded-xl w-full px-4 py-3 bg-white'>
        <img src={logo} alt="logo" className='max-w-36'/>
        <nav>
          <ul className='flex items-center gap-9 font-medium tracking-tight'>
            <li>
              <a href="">Flavors</a>
            </li>
            <li>
              <a href="">Our Story</a>
            </li>
            <li>
              <a href="">How it's Made</a>
            </li>
            <li>
              <a href="" className='flex items-center gap-2 justify-between'>Gifting
                <img src={Gift} className='max-w-11 pb-2' alt="" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <a href="" className='flex items-center justify-center rounded-xl text-nowrap font-medium px-4 py-3 gap-2 bg-white'>
        Explore Flavors
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="16" transform="matrix(-1 0 0 1 32 0)" fill="#ff6b57"/>
        <path d="M23 16H9M23 16L17 22M23 16L17 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </a>
    </header>
   </>
  )
}

export default Header