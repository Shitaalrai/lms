import React from 'react'
import { FiX } from 'react-icons/fi'

const Modal = ({ title, subtitle, onClose, children, className = 'max-w-md' }) => {
  return (
    <div
      onClick={onClose}
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4'
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={`w-full ${className} rounded-2xl bg-white p-6`}
      >
        <div className='flex items-start justify-between gap-3'>
          <div>
            <h2 className='text-[20px] font-bold tracking-tight'>{title}</h2>
            {subtitle && <p className='mt-1 text-[13px] text-gray-500'>{subtitle}</p>}
          </div>
          <button
            type='button'
            onClick={onClose}
            className='flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-500 hover:bg-slate-100 hover:text-slate-900'
          >
            <FiX size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default Modal
