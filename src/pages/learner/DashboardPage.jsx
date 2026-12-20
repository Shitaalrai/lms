import React, { useContext } from 'react'
import Button from '../../components/ui/Button'
import { AuthContext } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import { FiBook, FiCheckCircle, FiClock, FiPlayCircle } from 'react-icons/fi'
import { FaArrowLeft } from 'react-icons/fa6'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import StatsCard from '../../components/ui/StatsCard'
import { MyCoursesCard } from './MyCoursesPage'
import { TrendingSearches } from '../public/TrendingPage'
import CommunityCard, { CommunityMini } from '../../components/ui/CommunityCard'
import CourseCards from '../../components/ui/CourseCards'
import { Courses } from '../public/HomePage'
import { useQueries } from '@tanstack/react-query'
import { enrollments, learnercourseData, learnerForums, learnerTrending } from '../../lib/mutationQueries/learner'
import Loader from '../../components/ui/Loader'
 

 

const DashboardPage = () => {
  const { user } = useContext(AuthContext)
  const [{data:learnerstats,isPending},{data:courseData},{data:trendingNow},{data:forumQuestions}] = useQueries(
    {
      queries:[enrollments(),learnercourseData(),learnerTrending(),learnerForums()]
    }
  )
 
  if (isPending) return <Loader fullPage={true} label='' />
  
    const completedCourse = (learnerstats.results.filter((e)=>e.progress === "100%")).length
    const pendingCourse = (learnerstats.results.filter((e)=>parseInt(e.progress) < 100)).length
    
  
  const statsCard = [
    { id: 'enrolled', label: 'Courses enrolled', value: learnerstats?.results?.length, icon: FiBook },
    { id: 'progress', label: 'In progress', value:pendingCourse, icon: FiPlayCircle },
    { id: 'completed', label: 'Completed', value: completedCourse, icon: FiCheckCircle },
  ]
  return (
    <div>
      <DashboardSectionHeader
        title={`Welcome back, ${user.name}`}
        subtitle="Pick up where you left off."
        action={
          <Link to='/courses'>
            <Button btnType='primary'>Browse courses</Button>
          </Link>
        }
      />

      <div className='grid grid-cols-3 gap-6 py-6'>
        {
          statsCard.map(({ id, label, value, icon }) => (
            <StatsCard key={id} label={label} value={value} icon={icon} />
          ))
        }
      </div>

      <div className='grid grid-cols-3 gap-6'>
        <div className='col-span-2 space-y-4'>
          {/* continue learning div */}
          <div>
            <DashboardSectionHeader title="Continue learning" to="courses" linkLabel="All my courses" className="mb-5" />
            <div className='flex flex-col gap-4 '>
              {
                learnerstats?.results?.length === 0?
                <div className='flex justify-center items-center text-xl text-gray-500 p-5 h-[20rem] card'>
                  No courses yet.
                </div>:
                learnerstats?.results?.map((course, index) => {
                  return (
                    <MyCoursesCard
                      {...course.course}
                      progress={course.progress}
                      row
                    />
                  )
                })
              }
            </div>
          </div>
          {/* Reccomend learning div */}
          <div>
            <DashboardSectionHeader title="Recommended for you" className="mb-5" />
            <div className="mt-5 grid grid-cols-1 gap-4   sm:grid-cols-2 lg:grid-cols-3">
              {courseData?.results?.slice(0,3).map((course) => (
                <CourseCards key={course.id} course={course} />
              ))}
            </div>
          </div>
        </div>
        <div className='space-y-4'>
          <div className='card h-fit'>
            <DashboardSectionHeader title="Trending now" to="/trending" linkLabel="See all" size="sm" className="mb-5" />
            {
              trendingNow?.results?.length === 0 ?
              <div className='flex justify-center items-center text-[16px] h-[18rem] text-gray-500'>
                No trending topics for now.
              </div>
              :
               trendingNow?.results?.map((data, index) => (
              <TrendingSearches key={data.slug} {...data} />
            ))
            }
           
          </div>
          <div className='card h-fit'>
            <DashboardSectionHeader title="From the community" to="/forum" linkLabel="See all" size="sm" className="mb-5" />
            {
              forumQuestions?.results?.length === 0 ?
                <div className='flex justify-center items-center text-[16px] h-[18rem] text-gray-500'>
                No forum questions for now.
              </div>:
            forumQuestions?.results?.map((q) => (
              <CommunityMini key={q.id} q={q} />
            ))
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
