import React, { useState } from 'react'
import Section from '../../components/ui/Section'
import Input from '../../components/ui/Input'
import { FiMapPin, FiSearch } from 'react-icons/fi'
import { VscSettingsCompact } from 'react-icons/vsc'
import { TbCurrencyRupeeNepalese } from 'react-icons/tb'
import Tag from '../../components/ui/Tag'
import { HiStar } from 'react-icons/hi'
import { BiPlus } from 'react-icons/bi'
import { Courses } from './HomePage'
import CourseCards from '../../components/CourseCards'

const CourseCatalogPage = () => {
  const [showFilter, setshowFilter] = useState(false)

  const [filter, setFilter] = useState({
    type: "",
    location: "",
    salary: "",
    search: "",
  });
  const filterChange = (e) => {
    setFilter(prev => ({ ...prev, [e.target.name]: e.target.value }))

  }
  const filterTypes = [
    {
      label: "Job type",
      filters: [
        "Programming", "Design", "Business", "Data & AI", "Langauge"
      ]
    },
    {
      label: "Difficulty",
      filters: [
        "All Levels", "Beginner", "Intermediate", "Advanced"
      ]
    },
    {
      label: "Price",
      filters: [
        "Free only", "Has free preview video"
      ]
    },
   

  ]
  return (
    <>
      <Section title={"All Courses"} subtitle={"showing 118 courses for 'programming'"}>
        <div className='grid grid-cols-3 gap-3'>
          <div className='col-span-2'><Input placeholder="Search courses" icon={<FiSearch size={18} />} /></div>
          <select name="sort" id="sort" className='h-[42px] px-3.5 rounded-[10px] border border-slate-200 bg-white text-sm text-slate-900 outline-none transition-[border-color,box-shadow] placeholder:text-slate-500 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60 focus:shadow-[0_0_12px_rgba(148,163,184,0.35)]'>
            <option value="">Sort:Most popular</option>
            <option value="-total_students">Most popular</option>
            <option value="-average_rating">Highest rated</option>
            <option value="-total_reviews">Most reviewed</option>
            <option value="-total_lessons">Most lessons</option>
          </select>

        </div>

      </Section>
      <Section >

        <div className='flex flex-col md:flex-row gap-4'>
          {/* Show filter  */}
          <div className=" md:w-[20rem] block md:hidden    rounded-2xl border border-slate-300/90 bg-white px-6 py-2 shadow-sm">
            <div className="flex  items-center justify-between ">
              <div className="flex items-center gap-3">
                <VscSettingsCompact className="text-lg text-blue-700" />
                <div className="leading-tight">
                  <h2 className="text-base font-semibold text-gray-900">Filters</h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setshowFilter((prev) => !prev)}
                className="rounded-full  px-3 py-1 text-sm font-medium text-blue-700
               transition-colors duration-150 cursor-pointer
               hover:bg-blue-50 hover:text-blue-800
              "
              >
                {showFilter ? "Hide filter" : "Show filter"}
              </button>
            </div>
          </div>

          {/* filter section */}
          <div className={`h-fit md:w-[20rem] ${showFilter ? "" : "hidden"} md:block   rounded-2xl border border-slate-300/90 bg-white px-6 py-4 shadow-sm`}>
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700 ring-1 ring-blue-100">
                  <VscSettingsCompact className="text-lg" />
                </div>
                <div className="leading-tight">
                  <h2 className="text-base font-semibold text-gray-900">Filters</h2>
                  <p className="text-xs text-gray-500">Refine your results</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setFilter({
                  type: "",
                  location: "",
                  salary: "",
                  search: "",
                })}
                className="rounded-full px-3 py-1 text-sm font-medium text-blue-700
               transition-colors duration-150 cursor-pointer
               hover:bg-blue-50 hover:text-blue-800
               
               active:scale-95"
              >
                Clear all
              </button>
            </div>
            {/* JOb Type filter */}

            {
              filterTypes.map((type) => {
                return (
                  <div className='mt-4 border-b pb-5 border-gray-200' key={type.label}>
                    <h2
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500"
                    >
                      {type.label}
                    </h2>
                    <ul className='mt-3 flex flex-col gap-2 ml-2'>
                      {
                        type.filters.map((job) => {
                          return (
                            <li className='flex  items-center gap-2 text-[15px] font-semibold text-gray-600' key={job}>
                              <input
                                type="checkbox"
                                className="appearance-none w-4 h-4 cursor-pointer rounded border border-gray-300 checked:bg-primary checked:border-primary"
                                name={job}
                                id={job}
                                checked={filter.type === job}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setFilter(prev => ({ ...prev, type: job }))
                                  }
                                }}
                              />
                              <label htmlFor={job} className='capitalize'>{job.replace("_", " ")}</label>
                            </li>
                          )
                        })
                      }
                    </ul>
                  </div>
                )
              })
            }
            <div className='mt-4 pb-5'>
              <h2
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500"
              >
                Minimum rating
              </h2>
              <div className='flex items-center gap-3'>
                {
                  [3, 4, 5].map((e) => <Tag tagType={`${e === 4 ? "selected" : "chip"}`} key={e}>

                    {e}
                    <HiStar size={16} />
                    <BiPlus />

                  </Tag>)
                }
              </div>
            </div>
          </div>
          {/* Result */}
          <div className='grow px-2 py-1'>
            <div>
              <h2 className='font-bold text-xl'>0 jobs found</h2>
              <span className='text-gray-500  text-[16px]'>Only active jobs from approved companies are shown.</span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4  place-items-center sm:grid-cols-2 lg:grid-cols-3">
              {Courses.map((course) => (
                <CourseCards key={course.id} course={course} />
              ))}
            </div>
          </div>
        </div>

      </Section>
    </>
  )
}

export default CourseCatalogPage
