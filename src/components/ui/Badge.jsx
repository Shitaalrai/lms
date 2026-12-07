import React from 'react'

// badgeType
// published → <Badge badgeType="published">Published</Badge>
// review    → <Badge badgeType="review">In review</Badge>
// pending   → <Badge badgeType="pending">Pending</Badge>
// rejected  → <Badge badgeType="rejected">Rejected</Badge>
// featured  → <Badge badgeType="featured">Featured</Badge>
// draft     → <Badge badgeType="draft">Draft</Badge>

const Badge = ({
  badgeType = 'published',
  className = '',
  children,
  ...props
}) => {
  return (
    <span className={`badge badge-${badgeType} ${className}`} {...props}>
      {children}
    </span>
  )
}

export default Badge
