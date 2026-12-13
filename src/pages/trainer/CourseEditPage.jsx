import React, { useState } from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import { FiEye, FiSave } from 'react-icons/fi'

const CourseEditPage = () => {
   const [course,setCourse] = useState({})
  const STATUS_BADGE = {
    draft: { type: "pending", label: "Draft" },
    in_review: { type: "review", label: "In review" },
    published: { type: "published", label: "Published" },
    rejected: { type: "rejected", label: "Rejected" },
  };

  const badge = STATUS_BADGE[course.status] ?? STATUS_BADGE.draft;
  return (
    <>
      {/* design shows the course title here — swap in course.title once the page loads it */}
      <DashboardSectionHeader
        title="React & Next.js Bootcamp"
        action={
          <div className="flex items-center justify-between gap-3">
            <Badge badgeType={badge.type}>{badge.label}</Badge>

            <div className="flex items-center gap-2">
              <Button btnType="secondary">
                <span className="flex items-center gap-2 ">
                  <FiEye size={16} />
                  Preview
                </span>
              </Button>

              <Button btnType="primary">
                <span className="flex items-center gap-2">
                  <FiSave size={16} />
                  Save
                </span>
              </Button>
            </div>
          </div>

        }
      />

    </>
  )
}

export default CourseEditPage
