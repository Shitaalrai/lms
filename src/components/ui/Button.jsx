import React from 'react'

// btnType
// primary   → <Button btnType="primary">Save</Button> blueish
// accent    → <Button btnType="accent">Accent</Button> yellowish 
// secondary → <Button btnType="secondary">Cancel</Button> white 
// approve   → <Button btnType="approve">Approve</Button> 
// reject    → <Button btnType="reject">Reject</Button>
// ghost     → <Button btnType="ghost">Ghost</Button>

const Button = ({
  btnType = 'primary',
  type = 'button',
  className = '',
  children,
  onClick,
  ...props
}) => {
  return (
    <button
      onClick={onClick}
      type={type}
      className={`btn btn-${btnType} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
