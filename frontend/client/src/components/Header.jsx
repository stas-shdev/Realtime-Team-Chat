import React from 'react'
import './Header.css'
const Header = () => {
  return (
    <div className='header'>
      <h1 className='header-logo'>
        messenger :)
      </h1>
      <div className='navigation'>
        <div>Settings</div>
        <div>Help</div>
        <div>Search</div>
      </div>
    </div>
  )
}

export default Header
