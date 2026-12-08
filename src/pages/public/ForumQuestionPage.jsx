import React from 'react'
import Section from '../../components/ui/Section'
import CommunityCard from '../../components/ui/CommunityCard'
import AnswersCard from '../../components/ui/AnswersCard'
import Button from '../../components/ui/Button'

const ForumQuestionPage = () => {
  const question = [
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
  }
  ]

  const answer =[
     {
    id: "a1111111-1111-4111-8111-111111111111",
    question_id: "a1f0c2d4-1b3e-4c5a-9d11-0a1b2c3d4e01",
    author: {
      id: "b1111111-1111-4111-8111-111111111111",
      username: "john_dev",
      name: "John Smith",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    content: "In Next.js 15 App Router, you can fetch data directly inside an async Server Component using the fetch() function. You don't need useEffect or useState for basic data fetching. Simply await the API response, convert it to JSON, and render the data.",
    upvotes_count: 24,
    is_upvoted_by_me: true,
    created_at: "2026-12-08T06:23:26.249Z",
    updated_at: "2026-12-08T06:23:26.249Z",
  },
  {
    id: "a2222222-2222-4222-8222-222222222222",
    question_id: "a1f0c2d4-1b3e-4c5a-9d11-0a1b2c3d4e01",
    author: {
      id: "b2222222-2222-4222-8222-222222222222",
      username: "sarah_codes",
      name: "Sarah Johnson",
      avatar: "https://i.pravatar.cc/150?img=45",
    },
    content: "One important thing in Next.js 15 is that fetch requests are not cached by default. If you want to cache the response, you can use fetch(url, { cache: 'force-cache' }). Otherwise, use { cache: 'no-store' } when you need fresh data on every request.",
    upvotes_count: 18,
    is_upvoted_by_me: false,
    created_at: "2026-12-07T10:15:30.000Z",
    updated_at: "2026-12-07T10:15:30.000Z",
  },
  {
    id: "a3333333-3333-4333-8333-333333333333",
    question_id: "a1f0c2d4-1b3e-4c5a-9d11-0a1b2c3d4e01",
    author: {
      id: "b3333333-3333-4333-8333-333333333333",
      username: "alex_dev",
      name: "Alex Brown",
      avatar: "https://i.pravatar.cc/150?img=33",
    },
    content: "You can also create a separate async function for fetching data and call it inside your Server Component. For data that depends on user interactions, you can use a Client Component with useEffect or an event handler.",
    upvotes_count: 12,
    is_upvoted_by_me: false,
    created_at: "2026-12-06T14:45:00.000Z",
    updated_at: "2026-12-06T14:45:00.000Z",
  },
  {
    id: "a4444444-4444-4444-8444-444444444444",
    question_id: "a1f0c2d4-1b3e-4c5a-9d11-0a1b2c3d4e01",
    author: {
      id: "b4444444-4444-4444-8444-444444444444",
      username: "mike_frontend",
      name: "Michael Wilson",
      avatar: "https://i.pravatar.cc/150?img=15",
    },
    content: "Don't forget to handle loading and error states. Next.js provides loading.js for displaying loading UI and error.js for handling errors at the route level. These features help improve the user experience.",
    upvotes_count: 9,
    is_upvoted_by_me: false,
    created_at: "2026-12-05T09:30:00.000Z",
    updated_at: "2026-12-05T09:30:00.000Z",
  },

  ]
  return (
    <>
    <Section subtitle={"Community / Question"}>
     <div>
      {
        question.map((question,index)=>{
          return(

            <CommunityCard
              key={question.id}
              id={question.id}
              title={question.title}
              authorName={question.author.name}
              uploaddate={question.created_at}
              tags={question.tags}
              upvotes={question.upvotes_count}
            />
          )
        })
      }
     </div>
    </Section>
    <Section >
     <div className='flex justify-between'>
      <span className='text-xl font-bold'>{answer.length} answers</span>
      <div className='px-1.5 py-1.5 border bg-white rounded-2xl font-bold border-gray-300 text-[12px]'>
        <label htmlFor="sortValue">Sort:</label>
        <select name="sortValue" id="sortValue" className=' outline-none px-0.5'>
          <option value=""></option>
          <option value="best">best</option>
          <option value="better">better</option>
          <option value="better">good</option>

        </select>
      </div>
     </div>
     <div className='mt-4 flex flex-col gap-4'>
      {
        answer.map((answer,index)=>{
          return(
            <AnswersCard 
            key={answer.id}
            id={answer.id}
            name={answer.author.name}
            content={answer.content}
            created_at={answer.created_at}
            upvotes_count={answer.upvotes_count}
            />
          )
        })
      }
     </div>
     <div className='card flex flex-col gap-3 mt-4'>
      <p className='font-bold text-[14px]'>Your answer</p>
      <div className='w-full h-[7rem] border rounded-xl border-gray-300'>

      <textarea name="" id="" placeholder='write your answer...' className='resize-none outline-none w-full h-full p-3'></textarea>
      </div>
      <div>
        <Button btnType="primary">Post answer</Button>
      </div>
      
    </div>
    </Section>

    
    </>
  )
}

export default ForumQuestionPage
