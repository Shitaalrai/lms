import React from 'react'
import Section from '../../components/ui/Section'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import { IoIosCheckmarkCircle } from 'react-icons/io'
import { IoLocation } from 'react-icons/io5'
import { TiLocation } from 'react-icons/ti'
import { MdAddLocationAlt } from 'react-icons/md'
import { GoLocation } from 'react-icons/go'
import { FaBookOpen, FaBriefcase, FaLocationDot, FaUser, FaUserGroup } from 'react-icons/fa6'

const TrainerProfilePage = () => {
  return (
    <>
      <Section>
       <div className="card flex flex-col sm:flex-row sm:items-center gap-5 p-6">
  <div className="size-20 sm:size-30 shrink-0 text-2xl">
    <Avatar
      name="Sita Gurung"
      className="bg-indigo-200/70! text-indigo-700! tracking-widest"
    />
  </div>

  <div className="flex-1 min-w-0 space-y-3">
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
      <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-gray-900">
        Sita Gurung
      </h2>
      <Badge badgeType="published" className="inline-flex items-center gap-1">
        <IoIosCheckmarkCircle size={15} />
        Verified trainer
      </Badge>
    </div>

    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
      <span className="inline-flex items-center gap-1.5">
        <FaLocationDot className="text-primary shrink-0" size={13} />
        Kathmandu, Nepal
      </span>
      <span className="hidden sm:block size-1 rounded-full bg-gray-300" aria-hidden="true" />
      <span className="inline-flex items-center gap-1.5">
        <FaBriefcase className="text-primary shrink-0" size={13} />
        Senior Frontend Developer
      </span>
    </div>

    {/* Stats */}
    <div className="flex items-center gap-6 pt-3 border-t border-gray-100">
      <div className="flex items-center gap-2.5">
        <span className="grid place-items-center size-9 rounded-lg bg-primary/10 text-primary">
          <FaUserGroup size={15} />
        </span>
        <div className="leading-tight">
          <p className="text-base font-semibold text-gray-900">100</p>
          <p className="text-xs text-gray-500">Students</p>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <span className="grid place-items-center size-9 rounded-lg bg-primary/10 text-primary">
          <FaBookOpen size={14} />
        </span>
        <div className="leading-tight">
          <p className="text-base font-semibold text-gray-900">7</p>
          <p className="text-xs text-gray-500">Courses</p>
        </div>
      </div>
    </div>
  </div>
</div>
      </Section>
    </>
  )
}

export default TrainerProfilePage
