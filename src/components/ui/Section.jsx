import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

const Section = ({
  title,
  linkLabel,
  linkTo = '/',
  className = '',
  subtitle,
  children,
  
}) => {
  return (
    <section className={`px-4 sm:px-6 md:px-8 lg:px-16 py-2 lg:py-4 ${className}`}>
      {(title || subtitle || linkLabel) && (
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            {title && (
              <h2 className="text-[22px] font-bold tracking-wide">{title}</h2>
            )}
            {subtitle && <p className='text-[14px] text-gray-500'> {subtitle} </p>}
          </div>
          {linkLabel && (
            <Link
              to={linkTo}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
            >
              {linkLabel}
              <FiArrowRight size={14} />
            </Link>
          )}
        </div>
      )}
      {children}
    </section>
  )
}

export default Section
