import React from 'react'
import { Outlet } from 'react-router-dom'

const LearnerLayout = () => {
  return (
    <div>
      <div>LearnerLayout</div>
      <Outlet />
    </div>
  )
}

export default LearnerLayout
