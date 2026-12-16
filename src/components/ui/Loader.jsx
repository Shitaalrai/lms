import React from 'react'

const Loader = ({ label = 'Loading…', fullPage = false, size = 'md' }) => {
  const compact = size === 'sm'

  const spinner = (
    <div className='flex flex-col items-center justify-center gap-3'>
      <span
        className={`${compact ? 'size-4 border-2' : 'size-8 border-[3px]'} animate-spin rounded-full border-primary-tint border-t-primary`}
      />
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

  // Compact mode renders just the spinner, with no wrapper padding, so it can
  // sit inline inside buttons and other tight spots.
  if (compact) return spinner

  return <div className='flex items-center justify-center py-16'>{spinner}</div>
}

export default Loader
