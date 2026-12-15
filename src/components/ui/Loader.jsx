import React from 'react'

const Loader = ({ label = 'Loading…', fullPage = false }) => {
  const spinner = (
    <div className='flex flex-col items-center justify-center gap-3'>
      <span className='size-8 animate-spin rounded-full border-[3px] border-primary-tint border-t-primary' />
      {label && <p className='text-[13px] text-slate-500'>{label}</p>}
    </div>
  )

  if (fullPage) {
    return (
      <div className='flex  flex-1    items-center justify-center'>
        {spinner}
      </div>
    )
  }

  return <div className='flex items-center justify-center py-16'>{spinner}</div>
}

export default Loader
