import React, { useContext } from 'react'
import Button from '../../components/ui/Button'
import { AuthContext } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import { FiBook, FiCheckCircle, FiClock, FiPlayCircle } from 'react-icons/fi'
import { FaArrowLeft } from 'react-icons/fa6'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import { MyCoursesCard } from './MyCoursesPage'
import { TrendingSearches } from '../public/TrendingPage'
import CommunityCard, { CommunityMini } from '../../components/ui/CommunityCard'
import CourseCards from '../../components/ui/CourseCards'
import { Courses } from '../public/HomePage'

const DashboardPage = () => {
  const { user } = useContext(AuthContext)
  const learnerStats = [
    { id: 'enrolled', label: 'Courses enrolled', value: 6, icon: FiBook },
    { id: 'progress', label: 'In progress', value: 6, icon: FiPlayCircle },
    { id: 'completed', label: 'Completed', value: 2, icon: FiCheckCircle },
    { id: 'pending', label: 'Pending payments', value: 1, icon: FiClock },
  ]
  const courseData = [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "course": {
        "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        "title": "Complete React.js Development",
        "slug": "complete-react-js-development",
        "trainer_name": "John Smith",
        "thumbnail": "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600",
        "difficulty_level": "beginner"
      },
      "progress": "75%",
      "created_at": "2026-12-09T06:22:34.871Z"
    },
    {
      "id": "4ab96f75-6828-4673-c4fd-3d074a77bgb7",
      "course": {
        "id": "4ab96f75-6828-4673-c4fd-3d074a77bgb7",
        "title": "Advanced Node.js and Express",
        "slug": "advanced-node-js-express",
        "trainer_name": "Michael Brown",
        "thumbnail": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600",
        "difficulty_level": "advanced"
      },
      "progress": "45%",
      "created_at": "2026-12-08T10:15:20.000Z"
    },
    {
      "id": "5bc07a86-7939-4784-d5ge-4e185h88chc8",
      "course": {
        "id": "5bc07a86-7939-4784-d5ge-4e185h88chc8",
        "title": "Python Programming Fundamentals",
        "slug": "python-programming-fundamentals",
        "trainer_name": "Sarah Wilson",
        "thumbnail": "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600",
        "difficulty_level": "beginner"
      },
      "progress": "100%",
      "created_at": "2026-12-07T08:30:00.000Z"
    }
  ]
  const trendingNow = [

    {
      rank: 1,
      topic: "Artificial Intelligence",
      slug: "artificial-intelligence",
      search_volume: 125000,
      previous_volume: 85000,
      growth_percentage: 47.06,
      trending_score: 98.5,
    },
    {
      rank: 2,
      topic: "Web Development",
      slug: "web-development",
      search_volume: 42000,
      previous_volume: 60000,
      growth_percentage: -30.0,
      trending_score: 92.4,
    },
    {
      rank: 3,
      topic: "React 19",
      slug: "react-19",
      search_volume: 98000,
      previous_volume: 72000,
      growth_percentage: 36.11,
      trending_score: 89.7,
    },
    {
      rank: 4,
      topic: "Cybersecurity",
      slug: "cybersecurity",
      search_volume: 65000,
      previous_volume: 80000,
      growth_percentage: -18.75,
      trending_score: 85.3,
    },

  ]
  const forumQuestions = [
    {
      id: "a1f0c2d4-1b3e-4c5a-9d11-0a1b2c3d4e01",
      title: "How do I fetch data in Next.js 15 app router?",
      author: {
        id: "b7e1a9c0-2d4f-4a6b-8c10-1f2e3d4c5b01",
        username: "kiran.basnet",
        name: "Kiran Basnet",
        avatar: "",
      },
      tags: [
        { id: "c1d2e3f4-0001-4a00-9a00-000000000001", name: "Next.js", slug: "nextjs", description: "React framework for production apps", questions_count: 42 },
        { id: "c1d2e3f4-0002-4a00-9a00-000000000002", name: "React", slug: "react", description: "UI library for building interfaces", questions_count: 118 },
      ],
      answers_count: 12,
      upvotes_count: 34,
      is_upvoted_by_me: true,
      created_at: "2026-12-07T07:55:33.021Z",
      updated_at: "2026-12-07T09:12:10.400Z",
    },
    {
      id: "a1f0c2d4-1b3e-4c5a-9d11-0a1b2c3d4e02",
      title: "Best way to prepare for IELTS speaking in 4 weeks?",
      author: {
        id: "b7e1a9c0-2d4f-4a6b-8c10-1f2e3d4c5b02",
        username: "pooja.khadka",
        name: "Pooja Khadka",
        avatar: "",
      },
      tags: [
        { id: "c1d2e3f4-0003-4a00-9a00-000000000003", name: "IELTS", slug: "ielts", description: "English proficiency test preparation", questions_count: 27 },
        { id: "c1d2e3f4-0004-4a00-9a00-000000000004", name: "Speaking", slug: "speaking", description: "Spoken language practice", questions_count: 9 },
      ],
      answers_count: 7,
      upvotes_count: 18,
      is_upvoted_by_me: false,
      created_at: "2026-12-07T04:20:11.000Z",
      updated_at: "2026-12-07T05:02:45.000Z",
    },
    {
      id: "a1f0c2d4-1b3e-4c5a-9d11-0a1b2c3d4e03",
      title: "Difference between INNER JOIN and LEFT JOIN with example?",
      author: {
        id: "b7e1a9c0-2d4f-4a6b-8c10-1f2e3d4c5b03",
        username: "roshan.maharjan",
        name: "Roshan Maharjan",
        avatar: "",
      },
      tags: [
        { id: "c1d2e3f4-0005-4a00-9a00-000000000005", name: "SQL", slug: "sql", description: "Querying relational databases", questions_count: 56 },
      ],
      answers_count: 23,
      upvotes_count: 41,
      is_upvoted_by_me: true,
      created_at: "2026-12-06T10:45:00.000Z",
      updated_at: "2026-12-06T18:30:00.000Z",
    },
  ]
  return (
    <div>
      <div className=" flex items-center justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-bold tracking-wide">Welcome back, {user.name}</h2>
          <p className='text-[14px] text-gray-500'> Pick up where you left off. </p>

        </div>
        <Link to={"/courses"}>
          <Button btnType='primary'>Browse courses</Button>
        </Link>

      </div>

      <div className='grid grid-cols-4 gap-6 py-6'>
        {
          learnerStats.map(({ id, label, value, icon: Icon }) => {
            return (
              <div className='card h-40'>
                <div className='flex justify-between items-center'>
                  <span className='text-[15px] text-gray-500 font-semibold'>
                    {label}
                  </span>
                  <div className=' h-[34px] w-[34px] flex justify-center items-center rounded-lg  bg-primary/10 text-primary'>
                    <Icon size={20} />
                  </div>
                </div>
                <div className='mt-5'>
                  <p className='text-3xl font-semibold'>
                    {value}
                  </p>
                </div>
              </div>
            )
          })
        }
      </div>

      <div className='grid grid-cols-3 gap-6'>
        <div className='col-span-2 space-y-4'>
          {/* continue learning div */}
          <div>
            <DashboardSectionHeader title="Continue learning" to="courses" linkLabel="All my courses" className="mb-5" />
            <div className='flex flex-col gap-4 '>
              {
                courseData.map((course, index) => {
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
              {Courses.slice(0,3).map((course) => (
                <CourseCards key={course.id} course={course} />
              ))}
            </div>
          </div>
        </div>
        <div className='space-y-4'>
          <div className='card h-fit'>
            <DashboardSectionHeader title="Trending now" to="/trending" linkLabel="See all" size="sm" className="mb-5" />
            {trendingNow.map((data, index) => (
              <TrendingSearches key={data.slug} {...data} />
            ))}
          </div>
          <div className='card h-fit'>
            <DashboardSectionHeader title="From the community" to="/forum" linkLabel="See all" size="sm" className="mb-5" />
            {forumQuestions.map((q) => (
              <CommunityMini key={q.id} q={q} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
