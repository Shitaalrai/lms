import React from 'react'
import Loader from './Loader.jsx'

// btnType
// primary   → <Button btnType="primary">Save</Button> blueish
// accent    → <Button btnType="accent">Accent</Button> yellowish 
// secondary → <Button btnType="secondary">Cancel</Button> white 
// approve   → <Button btnType="approve">Approve</Button> 
// reject    → <Button btnType="reject">Reject</Button>
// ghost     → <Button btnType="ghost">Ghost</Button>
//
// isLoading → disables the button and shows a spinner next to the label

const Button = ({
  btnType = 'primary',
  type = 'button',
  className = '',
  children,
  onClick,
  isLoading = false,
  disabled = false,
  ...props
}) => {
  return (
    <button
      onClick={onClick}
      type={type}
      disabled={disabled || isLoading}
      className={`btn btn-${btnType} ${className}`}
      {...props}
    >
      {isLoading && <Loader label='' size='sm' />}
      {children}
    </button>
  )
}

export default Button
