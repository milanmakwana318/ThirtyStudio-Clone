import React, { useRef, useState, useEffect } from 'react'
import Canvas from './Canvas'
import LocomotiveScroll from 'locomotive-scroll'
import data from './data'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

import CircularText from "./CircularText"


const App = () => {

  const [showCanva, setshowCanvas] = useState(false);
  const [redSpanVisibal, setRedSpanVisibal] = useState(true);
  const [redSpanSize, setRedSpanSize] = useState(200);
  const [colorTheme, setColorTheme] = useState({
    background: "black",
    color: "white",
    transition: "all",
    duration: 1
  });

  const headingref = useRef(null);
  const growingSpanRef = useRef(null);



  useEffect(() => {
    const locomotiveScoll = new LocomotiveScroll();

    return () => locomotiveScoll.destroy();
  }, [showCanva]);

  useGSAP(() => {

    const handleClick = (e) => {

      const nextState = !showCanva;

      if (nextState) {
        setRedSpanSize(200);
        setRedSpanVisibal(true);
        setColorTheme({
          color: "black",
          background: "white",
          transition: "all",
          duration: 1.5
        })
      } else {
        setRedSpanSize(0);
        setRedSpanVisibal(false);
        setColorTheme({
          color: "white",
          background: "black",
          transition: "all",
          duration: 1.5
        })
      }

      setshowCanvas(nextState);

      gsap.set(growingSpanRef.current, {
        top: e.clientY,
        left: e.clientX,
      });

      gsap.to(growingSpanRef.current, {
        scale: nextState ? 200 : 0,
        duration: 0.6,
        ease: "power2.inOut",
      });
    };

    const el = headingref.current;
    if (el) {
      el.addEventListener("click", handleClick);
    }

    return () => {
      if (el) {
        el.removeEventListener("click", handleClick);
      }
    };

  }, [showCanva]);


  return (
    <>
      <span ref={growingSpanRef} className='growing w-5 h-5 block fixed top-0 left-0 rounded-full'></span>
      <div className='relative w-full  min-h-screen '>
        {showCanva &&
          data[2].map((canvasDetail, index) => (
            <Canvas key={`${index}`} details={canvasDetail} />
          ))}

        <div className="w-full h-screen font-['Helvetica_Now_Display relative z-1']" style={{ color: colorTheme.color, transition: colorTheme.transition, transitionDuration: `${colorTheme.duration}s` }}>
          {/* Navigation */}
          <nav className='flex items-center justify-between p-10  w-full ' style={{ color: colorTheme.color, transition: colorTheme.transition, transitionDuration: `${colorTheme.duration}s` }}>
            <div className='brand text-4xl font-bold' >Thirtysixstudio</div>

            <div className='links flex gap-15'>
              {['What we do', 'Who we are', 'How we give back', 'Talk to us'].map((item, index) => (
                <a
                  key={index}
                  href={`#${item.toLowerCase().replace(/ /g, '-')}`} className='text-sm uppercase tracking-widest hover:opacity-60 transition duration-300' style={{ color: colorTheme.color }}>
                  {item}
                </a>
              ))}
            </div>
          </nav>

          {/* Sections */}
          <div className="textContainer w-full px-4 md:px-[20%] flex my-10 mx-[5%] gap-15 relative z-1">

            <div className='text w-[45%]  '>
              <h3 className='text-5xl leading-[1.1] font-bold'>At Thirtysixstudio, we build digital assets and immersive experiences for purposeful brands.</h3>
              <p className='text-[1.2rem]  w-[80%] mt-10 '>We're a boutique production studio focused on design, animation, and technology, constantly rethinking what digital craft can do for present-day ads and campaigns.</p>

              <p className='mt-10 text-[1.6rem]'>Scroll</p>
            </div>

            <CircularText color={colorTheme.color} />
          </div>

          <div className='w-full mt-30 px-20  '>
            <h1 ref={headingref}
              className='text-[16rem] font-normal absolute bottom-0 tracking-tight leading-none cursor-pointer select-none' >
              Thirtysixstudio
            </h1>
          </div>
        </div>
      </div>

      <div className="w-full h-screen  overflow-y-hidden border-t-2 border-b-2 relative z-1 " style={{ color: colorTheme.color, borderColor: colorTheme.color, transition: colorTheme.transition, transitionDuration: `${colorTheme.duration}s` }}>



        {/* Fisrt div */}
        <div className='w-full h-[60%]  flex justify-center items-center gap-30 relative z-1'>
          {showCanva &&
            data[0].map((canvasDetail, index) => (
              <Canvas key={`${index}`} details={canvasDetail} />
            ))}
          <div className="leftContent w-[20%] pt-10  h-[50%] text-center">
            <h2 className='text-xl'>01 <span className="inline-block bg-white h-1 w-5 border-b-2 border-black mb-1"></span> WHAT WE DO</h2>
          </div>
          <div className="rightContent w-[20%]">
            <p className='text-3xl leading-[1.5] text-3xl'>We aim to elevate digital production in the advertising space, bringing your ideas to life.</p>
          </div>

          {showCanva &&
            data[2].map((canvasDetail, index) => (
              <Canvas key={`${index}`} details={canvasDetail} />
            ))}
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
            <p className='text-sm leading-[1.5]'>As a contemporary studio, we use cutting-edge design practices and the latest technologies to deliver current digital work.</p>
            <br />
            <p className='text-sm leading-[1.5]'>Our commitment to innovation and simplicity, paired with our agile approach, ensures your journey with us is smooth and enjoyable from start to finish.</p>
          </div>
        </div>
      </div>

      <div className='h-[40vh] w-full text-left relative flex justify-center py-8 '>
        {showCanva &&
          data[0].map((canvasDetail, index) => (
            <Canvas key={`${index}`} details={canvasDetail} />
          ))}
        <div className='w-[40%] h-full  mt-10 relative z-1' style={{ color: colorTheme.color, transition: colorTheme.transition, transitionDuration: `${colorTheme.duration}s` }}>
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

      <div className='border-t-2 h-[50vh] z-1 relative w-full flex justify-center ' style={{ borderColor: colorTheme.color }}>
        <div className='h-full w-[40vw]  relative  z-1 py-8 flex gap-10 justify-center items-center flex-col' style={{ color: colorTheme.color, transition: colorTheme.transition, transitionDuration: `${colorTheme.duration}s` }}>
          <input style={{
            border: `3px solid ${colorTheme.color}`,
            color: colorTheme.color,
            backgroundColor: colorTheme.background,
            transition: colorTheme.transition,
            transitionDuration: `${colorTheme.duration}s`
          }}
            className='h-[5vh] w-[40vw] px-5 py-2 rounded-2xl '
            type="text" name="name" id="inputName" placeholder='Name*' />
          <input style={{
            border: `3px solid ${colorTheme.color}`,
            color: colorTheme.color,
            backgroundColor: colorTheme.background,
            transition: colorTheme.transition,
            transitionDuration: `${colorTheme.duration}s`
          }}
            className='h-[5vh] w-[40vw] px-5 py-2 rounded-2xl'
            type="email" name="email" id="inputEmail" placeholder='Email*' />

          <select id="selectTopic" className='h-[5vh] w-[40vw] px-5 py-2 rounded-2xl' style={{ border: `3px solid ${colorTheme.color}`, color: colorTheme.color, backgroundColor: colorTheme.background, transition: colorTheme.transition, transitionDuration: `${colorTheme.duration}s` }}>

            <option name="" id="sl1"
            > Talk About a Projects</option>

            <option name="" id="sl2"
            > Become Part of team</option>

            <option name="" id="sl3"
            > Something else</option>

          </select>
        </div>
      </div>
    </>
  )
}

export default App
