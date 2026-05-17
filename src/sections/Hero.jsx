import React from 'react'
import { words } from '../constants'
import Button from '../components/Button'
import HeroExperience from '../components/HeroModels/HeroExperience'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import AnimatedCounter from '../components/AnimatedCounter'
// run with npm run dev


const Hero = () => {

  useGSAP(() => {
    // go from first object to second object
    gsap.fromTo('.hero-text h1',
      {
        y: 50,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 1,
        ease: 'power2.inOut'
      },
    )
  })

  return (
    <section id="hero" className='relative overflow-x-hidden' style={{ backgroundImage: "url('/images/friedChicken.png')" }}>
      <div className="animated-bg" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="column" />
        ))}
      </div>
      {/* <div className='absolute top-0 left-0 z-10'>
        <img src="/images/bg.png" alt="Background" />
      </div> */}

      <div className='hero-layout'>
        {/* LEFT: Hero content */}
        <header className='flex flex-col justify-center items-center text-center w-full min-h-screen px-5'>          <div className='flex flex-col gap-7'>
          <div className='hero-text' style={{ alignItems: 'center' }}>
            <h1 style={{marginRight: "200px", width: "200%"}}>Feeding
              <span className='slide'>
                <span className='wrapper'>
                  {words.map((word) => (
                    <span key={word.text} className='flex items-center md:gap-3 gap-1 pb-2'>
                      <img src={word.imgPath} alt={word.text} className='xl:size-12 md:size-10 size-7 md:p-2 p-1 
      rounded-full bg-white-50'
                      />

                      <span>{word.text}</span>

                    </span>
                  ))}
                </span>
              </span>

            </h1>

            <h1>With Delicious Soulfood</h1>
          </div>


          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: "350px" }}>
            <Button
              href="/menu"
              className="md:w-80 md:h-16 w-60 h-12"
              id="button"
              text="Check Out The Menu"
            />
          </div>

        </div>
        </header>
        {/* RIGHT: 3d model */}
        {/* means something important right here */}
        {/* <figure>
          <div className='hero-3d-layout'>
            <HeroExperience />
          </div>
        </figure> */}



      </div>

    </section>
  )
}

export default Hero