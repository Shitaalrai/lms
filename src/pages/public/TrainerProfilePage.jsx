import React from 'react'
import Section from '../../components/ui/Section'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import { IoIosCheckmarkCircle } from 'react-icons/io'
import { IoLocation, IoStar } from 'react-icons/io5'
import { TiLocation } from 'react-icons/ti'
import { MdAddLocationAlt } from 'react-icons/md'
import { GoCommentDiscussion, GoLocation, GoStar } from 'react-icons/go'
import { FaBookOpen, FaBriefcase, FaComments, FaLocationDot, FaRegStar, FaUser, FaUserGroup, FaUserPlus } from 'react-icons/fa6'
import Button from '../../components/ui/Button'
import { LuUserPlus } from 'react-icons/lu'
import { AiOutlineInfoCircle } from 'react-icons/ai'
import { BsFillInfoCircleFill, BsLightbulbFill } from 'react-icons/bs'
import { FcInfo } from 'react-icons/fc'
import { FiExternalLink, FiInfo } from 'react-icons/fi'
import { Courses } from './HomePage'
import CourseCards from '../../components/ui/CourseCards'
import { TfiLayoutGrid2Alt } from 'react-icons/tfi'
import { HiLightBulb, HiOutlineViewGridAdd } from 'react-icons/hi'
import { GiSkills } from 'react-icons/gi'
const TrainerProfilePage = () => {
  const trainerStats = [
    {
      label: "Students",
      count: 100,
      Icon: FaUserGroup,

    },
    {
      label: "Courses",
      count: 7,
      Icon: FaBookOpen,
    },
    {
      label: "Avg rating",
      count: 4.8,
      Icon: FaRegStar,
    },
    {
      label: "Reviews",
      count: 2100,
      Icon: FaComments,
    }
  ]
  return (
    <>
      <Section>
        <div className="card flex  flex-col sm:flex-row sm:items-center gap-5 p-6">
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
              {
                trainerStats.map(({ label, count, Icon }) => {
                  return (
                    <div className="flex items-center gap-2.5">
                      <span className="grid place-items-center size-9 rounded-lg bg-primary/10 text-primary">
                        <Icon size={15} />
                      </span>
                      <div className="leading-tight">
                        <p className="text-base font-semibold text-gray-900">{count}</p>
                        <p className="text-xs text-gray-500">{label}</p>
                      </div>
                    </div>
                  )
                })
              }



            </div>
          </div>
          <div >
            <Button btnType="primary" className='text-[1rem]!'>
              <LuUserPlus size={18} />
              Follow
            </Button>

          </div>
        </div>
      </Section>
      <Section className='flex '>
        {/* About ra courses */}
        <div className='flex-1 flex flex-col gap-5'>
          <div className='card'>
            <div className='max-w-160'>
              <h2 className="text-[22px] inline-flex items-center gap-1.5 font-bold tracking-wide">
                <FiInfo size={20} className='text-primary' /> About
              </h2>
              <p className='text-[16px] mt-1 text-gray-600'>I have been building for the web for 8 years and teaching for 4. My courses focus on practical projects you can put in a portfolio.</p>
            </div>
          </div>
          <div >
            <div>
              <h2 className="text-[22px] inline-flex items-center gap-2 font-semibold tracking-wide"><HiOutlineViewGridAdd size={20} className='text-primary-dark' />
                Courses by Sita (7)</h2>
              <div className="mt-5 grid grid-cols-1 gap-4  sm:grid-cols-2 lg:grid-cols-3">
                {Courses.map((course) => (
                  <CourseCards key={course.id} course={course} />
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* expertise ra  social div */}
        <div className='space-y-4 ml-5'>
          <div className='card h-fit w-90'>
            <h2 className='text-lg font-semibold inline-flex items-center gap-2'>


              Expertise</h2>

            <div className='mt-2 flex flex-wrap gap-3'>
              {
                ["React", "Next.js", "TypeScript", "Node.js"].map((e) => <Badge badgeType="featured">{e}</Badge>
                )
              }
            </div>
          </div>
          <div className='card h-fit w-90'>
            <h2 className='text-lg font-semibold inline-flex items-center gap-2'>


              Socials</h2>

            <div className='mt-2 flex  flex-wrap gap-3'>
              {
                ["https://github.com/Shitaalrai/","https://www.facebook.com/shital.rai.827103"].map((e) => <a href={e} target='_blank' className='flex-1 flex justify-between group items-center text-gray-600 bg-gray-200 py-2 px-4 rounded-xl' >{e.slice(0,35)}.. <FiExternalLink className='group-hover:text-primary-dark transition-all duration-200 ease-in group-hover:-translate-y-0.75' size={18}/>
</a>
                )
              }
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}

export default TrainerProfilePage
