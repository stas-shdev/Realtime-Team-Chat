import { useState } from 'react'

const useMessageMenu = (currentMessageId) => {
  const [xPos, setXPos] = useState(0)
  const [yPos, setYPos] = useState(0)

  const [isMenuVisible, setMenuVisibility] = useState(false)

  const onContextFunc = (e) => {
    if (e.target.className == "ownerUserMsg" || e.target.className == "otherUserMsg") {
      e.preventDefault()
      e.stopPropagation()
      const parentRect = e.currentTarget.getBoundingClientRect()
      const xRelPos = e.clientX - parentRect.left
      const yRelPos = e.clientY - parentRect.top
      if (xRelPos + 170 > parentRect.width) {
        setXPos(parentRect.width - 180)
      } else {
        setXPos(xRelPos)
      }
      if (yRelPos + 37 > parentRect.height) {
        setYPos(parentRect.height - 47)
      } else {
        setYPos(yRelPos)
      }
      setMenuVisibility(true)
      currentMessageId.current = e.target.dataset.id
    }
  }
  return { xPos, yPos, isMenuVisible, setMenuVisibility, onContextFunc }
}
export default useMessageMenu