import React, { useRef, useEffect, useState, useMemo } from 'react'
import canvasImages from './canvasImage'
import gsap from 'gsap'

const Canvas = ({ details }) => {
  const { startIndex, numImages, duration, size, top, left, zIndex } = details

  const canvasRef = useRef(null)
  const [index, setIndex] = useState(startIndex)
  const scrollSpeed = useMemo(() => '0.5', [])

  useEffect(() => {
    // scrollSpeed is set
  }, [])

  useEffect(() => {
    const tweenState = { value: startIndex }
    gsap.to(tweenState, {
      value: startIndex + numImages - 1,
      duration,
      ease: 'linear',
      repeat: -1,
      onUpdate: () => {
        setIndex(Math.floor(tweenState.value))
      },
    });

    gsap.from(canvasRef.current,{
      opacity: 0,
      duration: 0.5,
      ease: "power2.inOut"
    })


  }, [numImages, duration, startIndex])

  useEffect(() => {

    const scale = window.devicePixelRatio

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const image = new Image()
    // const safeIndex = index % canvasImages.length
    // this is to ensure that the index does not exceed the length of canvasImages array


    const safeIndex = index % canvasImages.length
    const src = canvasImages[safeIndex]
    if (!src) return

    image.src = src
    image.onload = () => {
      canvas.width = canvas.offsetWidth * scale
      canvas.height = canvas.offsetHeight * scale
      canvas.style.width = canvas.offsetWidth + 'px'
      canvas.style.height = canvas.offsetHeight + 'px'
      ctx.scale(scale, scale)
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)
      ctx.drawImage(image, 0, 0, canvas.offsetWidth, canvas.offsetHeight)
    }
    image.onerror = () => {
      console.warn('Failed to load canvas image:', src)
    }
  }, [index])

  return (
    <canvas
      data-scroll
      data-scroll-speed={scrollSpeed}
      ref={canvasRef}
      id='canvas'
      style={{
        width: `${size * 1.5}px`,
        height: `${size * 1.5}px`,
        // position: 'absolute',
        top: `${top}%`,
        left: `${left}%`,
        zIndex: `${zIndex}`,
      }}
      className='absolute'
    ></canvas>
  )
}

export default Canvas
