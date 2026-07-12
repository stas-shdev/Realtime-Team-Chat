import { useRef,useLayoutEffect } from 'react'

const useMessagesScroll = (lastActionRef,messagesList,getPaginatedMessagesFunc) => {
  const scrollBlock = useRef(null)
  const scrollBlockChild=useRef(null)
  const isAtBottom = useRef(true)

  const scrollPrevPosition = useRef(0)

  const handleScroll = () => {
    const scrollEl = scrollBlock.current.getScrollElement()
    isAtBottom.current = scrollEl.scrollHeight - scrollEl.scrollTop - scrollEl.clientHeight < 10
    scrollPrevPosition.current = { scrollHeight: scrollEl.scrollHeight, scrollTop: scrollEl.scrollTop }
    if (scrollEl.scrollTop == 0) {
      lastActionRef.current = 'paginationLoad'
      getPaginatedMessagesFunc()
    }
  }

  const scrollToBottomImmediately = () => {
    scrollBlockChild.current.scrollIntoView({ behavior: 'auto', block: 'end' })
  }
  const scrollToBottomSmooth = () => {
    scrollBlockChild.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }

  const AllMessagesRef = useRef(null)

  useLayoutEffect(() => {
    // console.log(lastActionRef)
    if (!lastActionRef || !scrollBlock.current) return;
    const scrollElementNew = scrollBlock.current.getScrollElement()
    if (scrollElementNew.clientHeight === scrollElementNew.scrollHeight) {
      getPaginatedMessagesFunc()
      lastActionRef.current='initialLoad'
    }
    if (lastActionRef.current == 'initialLoad') {
      scrollToBottomImmediately()
      return;
    } else if (lastActionRef.current == 'send') {
      scrollToBottomSmooth()
    } else if (lastActionRef.current == 'receive' && isAtBottom.current) {
      scrollToBottomSmooth()
    } else if (lastActionRef.current == 'paginationLoad') {
      scrollElementNew.scrollTop = scrollElementNew.scrollHeight - scrollPrevPosition.current.scrollHeight
    }
  }, [messagesList])
  return {scrollBlock,scrollBlockChild,handleScroll}
}

export default useMessagesScroll