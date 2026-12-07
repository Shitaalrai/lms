import React from 'react'
import { Outlet } from 'react-router-dom'

const TrainerLayout = () => {
  return (
    <div>
      <div>TrainerLayout</div>
      <Outlet />
    </div>
  )
}

export default TrainerLayout
