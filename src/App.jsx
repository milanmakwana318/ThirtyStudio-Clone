import React, { useRef, useState, useEffect } from 'react'
import Canvas from './Canvas'
import LocomotiveScroll from 'locomotive-scroll'
import data from './data'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const App = () => {
  const [showCanva, setshowCanvas] = useState(false);
  const [redSpanVisibal, setRedSpanVisibal] = useState(false);
  const [redSpanSize, setRedSpanSize] = useState(200)
  const headingref = useRef(null);
  const growingSpanRef = useRef(null);


  useEffect(() => {
    const locomotiveScoll = new LocomotiveScroll();

  },)

  useGSAP(() => {

    headingref.current.addEventListener("click", (e) => {
      if (showCanva) {
        setRedSpanSize(200);
        setRedSpanVisibal(true)
      } else {
        setRedSpanSize(0);
        setRedSpanVisibal(false)
      }

      setshowCanvas(!showCanva)
      gsap.set(growingSpanRef.current, {
        top: e.clientY,
        left: e.clientX,
      })
      gsap.to(growingSpanRef.current, {
        scale:  redSpanSize ,
        duration: 0.6,
        ease: "power2.inOut",
      })
    })

  }, [showCanva])


  return (
    <>
      <span ref={growingSpanRef} className='growing block fixed top-0 left-0 w-5 h-5 rounded-full'></span>
      <div data-scroll-container className='relative w-full  min-h-screen '>
        {showCanva &&
          data[0].map((canvasDetail, index) => (
            <Canvas key={`${index}`} details={canvasDetail} />
          ))}

        <div className="w-full h-screen text-white font-['Helvetica_Now_Display relative z-1']">
          {/* Navigation */}
          <nav className='flex items-center justify-between p-8  w-full '>
            <div className='brand text-3xl font-bold' >ThirstyStudio</div>

            <div className='links flex gap-10'>
              {['Home', 'About', 'Projects', 'Contact'].map((item, index) => (
                <a
                  key={index}
                  href={`#${item.toLowerCase()}`} className='text-lg hover:text-gray-300 hover:scale-105 transition duration-300'>
                  {item}
                </a>
              ))}
            </div>
          </nav>

          {/* Sections */}
          <div className="textContainer w-full px-4 md:px-[20%] ">

            <div className='text w-[60%]  '>
              <h3 className='text-3xl leading-[1.5] '>At Thirtysixstudio, we build digital assets and immersive experiences for purposeful brands.</h3>
              <p className='text-lg w-[80%] mt-10 font-medium'>We're a boutique production studio focused on design, animation, and technology, constantly rethinking what digital craft can do for present-day ads and campaigns.</p>

              <p className='mt-10 text-md'>Scroll</p>
            </div>
          </div>

          <div className='w-full mt-30 px-20  '>
            <h1 ref={headingref}
              className='text-[13rem] font-normal tracking-tight leading-none' >
              Thirtysixstudio
            </h1>
          </div>
        </div>
      </div>

      <div className="w-full h-screen  overflow-y-hidden text-white border-t-2 border-b-2 border-white relative ">
        {showCanva &&
          data[1].map((canvasDetail, index) => (
            <Canvas key={`${index}`} details={canvasDetail} />
          ))}
        {/* Fisrt div */}
        <div className='w-full h-[60%]  flex justify-center items-center gap-30 relative z-1'>
          <div className="leftContent w-[20%] pt-10  h-[50%] text-center">
            <h2 className='text-xl'>01 <span className="inline-block bg-white h-1 w-5 border-b-2 border-black mb-1"></span> WHAT WE DO</h2>
          </div>
          <div className="rightContent w-[20%]">
            <p className='text-3xl leading-[1.5] text-3xl'>We aim to elevate digital production in the advertising space, bringing your ideas to life.</p>
          </div>
        </div>

        {/* second div */}
        <div className='w-full h-[30%]  flex justify-center items-center gap-30'>
          {showCanva &&
            data[6].map((canvasDetail, index) => (
              <Canvas key={`${index}`} details={canvasDetail} />
            ))}
          <div className="leftContent w-[20%] pt-10  h-[50%] text-center">

          </div>
          <div className="rightContent w-[20%]">
            <p className='text-sm leading-[1.5] text-3xl'>As a contemporary studio, we use cutting-edge design practices and the latest technologies to deliver current digital work.</p>
            <br />
            <p className='text-sm leading-[1.5] text-3xl'>Our commitment to innovation and simplicity, paired with our agile approach, ensures your journey with us is smooth and enjoyable from start to finish.</p>
          </div>
        </div>
      </div>

      <div className='h-[40vh] w-full text-left relative flex justify-center py-8'>
        {showCanva &&
          data[2].map((canvasDetail, index) => (
            <Canvas key={`${index}`} details={canvasDetail} />
          ))}
        <div className='w-[40%] h-full text-white m-0 relative z-[-1]'>
          <h1
            className='text-2xl'
          >Our Service</h1>
          <br />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, eos.
            Quasi expedita doloremque eius laudantium cumque obcaecati aliquid porro recusandae.
            Nihil quae architecto dolorem ducimus ratione reiciendis debitis magnam ut.
            Quisquam delectus commodi minus inventore officiis laborum eveniet culpa at!
            Quae porro repellendus repudiandae. Ullam quisquam amet dolorem rerum tempora.
          </p>
        </div>
      </div>

      <div className='border-t-2 h-[50vh]  border-white z-[-1] relative w-full flex justify-center '>
        <div className='h-full w-[40vw]  relative py-8 text-white  flex gap-10 justify-center items-center flex-col' >
          <input
            className='h-[5vh] w-[40vw] px-5 py-2 bg-amber-50 text-black rounded-2xl '
            type="text" name="" id="" placeholder='Name*' />
          <input
            className='h-[5vh] w-[40vw] px-5 py-2 bg-amber-50 text-black rounded-2xl'
            type="text" name="" id="" placeholder='Name*' />

          <select value="" className='h-[5vh] w-[40vw] px-5 py-2 bg-amber-50 text-black rounded-2xl'>
            <option name="" id="sl1" className='text-black'> Talk About a Projects</option>
            <option name="" id="sl2" className='text-black'> Become Part of team</option>
            <option name="" id="sl3" className='text-black'> Something else</option>
          </select>
        </div>
      </div>
    </>
  )
}

export default App
