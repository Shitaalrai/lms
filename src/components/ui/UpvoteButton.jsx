import React from 'react'
import { PiArrowFatUp, PiArrowFatUpFill } from "react-icons/pi";

const UpvoteButton = ({ active = false, onClick }) => {
  const Icon = active ? PiArrowFatUpFill : PiArrowFatUp
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center cursor-pointer justify-center transition-transform duration-200 active:scale-90 ${active ? "text-primary" : "text-slate-600"
        }`}
    >
      <Icon size={20} color="currentColor" />
    </button>
  )
}

export default UpvoteButton
