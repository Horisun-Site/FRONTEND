import React from 'react'
import './Welcome.css'
import Timer from '../Component/Timer'
import Navpc from '../Component/Navpc'

const Welcome = () => {
  return (
    <div className='road'>
      <Navpc/>
      <Timer duration={2 * 24 * 60 * 60 * 1000 }/>
      <div className='red'>

      </div>
    </div>
  )
}

export default Welcome