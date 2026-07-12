import React, { useState, useRef, forwardRef } from 'react'
import classnames from 'classnames'
import SimpleBar from 'simplebar-react'
import "simplebar-react/dist/simplebar.min.css"
import "./CustomScroll.css"
const CustomScroll = forwardRef(( props,ref) => {
  const { children, className, onScrollCapture } = props

  const [scrolling, setScrolling] = useState('true')

  const scrollTimer = useRef('');

  const checkScrolling = () => {
    onScrollCapture()
    setScrolling('true')
    clearTimeout(scrollTimer.current)
    scrollTimer.current = setTimeout(() => {
      setScrolling('false')
    }, 350)
  }
  
  return (
    <SimpleBar ref={ref} data-scrolling={scrolling} className={classnames('customScrollbar', className)} onScrollCapture={checkScrolling}/* {...props}*/>
      {children}
    </SimpleBar>
  )
})

export default CustomScroll
