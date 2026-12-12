import React from 'react'

// tagType
// chip     → <Tag>Chip</Tag> white pill
// selected → <Tag tagType="selected">Selected chip</Tag> ink solid

const Tag = ({
  tagType = 'chip',
  type = 'button',
  className = '',
  children,
  onClick,
  ...props

}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`tag tag-${tagType} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Tag
