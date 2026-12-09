import React, { useState } from 'react'
import Section from '../../components/ui/Section'
import MyCoursesCard from '../../components/ui/MyCoursesCard'

const MyCoursesPage = () => {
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
    },
    {
      "id": "6cd18b97-804a-4895-e6hf-5f296i99did9",
      "course": {
        "id": "6cd18b97-804a-4895-e6hf-5f296i99did9",
        "title": "Full Stack Web Development with MERN",
        "slug": "full-stack-web-development-mern",
        "trainer_name": "David Miller",
        "thumbnail": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
        "difficulty_level": "intermediate"
      },
      "progress": "20%",
      "created_at": "2026-12-06T14:45:10.000Z"
    },
    {
      "id": "7de29ca8-915b-4906-f7ig-6g307j00eje0",
      "course": {
        "id": "7de29ca8-915b-4906-f7ig-6g307j00eje0",
        "title": "UI/UX Design Essentials",
        "slug": "ui-ux-design-essentials",
        "trainer_name": "Emily Johnson",
        "thumbnail": "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600",
        "difficulty_level": "intermediate"
      },
      "progress": "60%",
      "created_at": "2026-12-05T09:12:45.000Z"
    }
  ]
  const [progress,setProgress] = useState("completed");
  return (
    <>
    <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-bold tracking-wide">My courses</h2>
          <p className='text-[14px] text-gray-500'>courses you are enrolled in.  </p>
        </div>
        </div>
        <div className='flex gap-5 border-b border-gray-300 py-4 font-bold text-gray-500 text-[16px]'>
          <span className={`${progress === "inProgress" && "text-primary "} hover:cursor-pointer`} onClick={()=>setProgress("inProgress")} >In progress</span>
          <span className={`${progress === "completed" && "text-primary"} hover:cursor-pointer`} onClick={()=>setProgress("completed")}>Completed</span>
          <span className={`${progress === "notStarted" && "text-primary"} hover:cursor-pointer`} onClick={()=>setProgress("notStarted")}>Not started</span>
        </div>
        <div className='mt-8 grid grid-cols-3 gap-x-4 gap-y-6'>
           {
            courseData.map((course,index)=>{
              return(
                <MyCoursesCard
                key={course.course.id}
                id={course.course.id}
                title={course.course.title}
                trainer_name={course.course.trainer_name}
                thumbnail={course.course.thumbnail}
                progress={course.progress}
                 />
              )
            })
           }
        </div>
    </>
   
  )
}

export default MyCoursesPage
