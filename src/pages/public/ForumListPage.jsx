import React from 'react'
import Section from '../../components/ui/Section'
import Input from '../../components/ui/Input'
import { FiSearch } from 'react-icons/fi'
import Tag from '../../components/ui/Tag'
import CommunityCard from '../../components/ui/CommunityCard'
import Button from '../../components/ui/Button'
import { FaPlus } from "react-icons/fa6";
import Badge from '../../components/ui/Badge'
import Avatar from '../../components/ui/Avatar'


const ForumListPage = () => {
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
  {
    id: "a1f0c2d4-1b3e-4c5a-9d11-0a1b2c3d4e04",
    title: "Figma auto-layout not resizing children correctly",
    author: {
      id: "b7e1a9c0-2d4f-4a6b-8c10-1f2e3d4c5b04",
      username: "nisha.tamang",
      name: "Nisha Tamang",
      avatar: "",
    },
    tags: [
      { id: "c1d2e3f4-0006-4a00-9a00-000000000006", name: "Figma", slug: "figma", description: "Collaborative interface design tool", questions_count: 31 },
      { id: "c1d2e3f4-0007-4a00-9a00-000000000007", name: "UI Design", slug: "ui-design", description: "User interface design principles", questions_count: 48 },
    ],
    answers_count: 4,
    upvotes_count: 9,
    is_upvoted_by_me: false,
    created_at: "2026-12-06T06:10:22.000Z",
    updated_at: "2026-12-06T06:10:22.000Z",
  },
  {
    id: "a1f0c2d4-1b3e-4c5a-9d11-0a1b2c3d4e05",
    title: "Is Flutter or React Native better for a first job in Kathmandu?",
    author: {
      id: "b7e1a9c0-2d4f-4a6b-8c10-1f2e3d4c5b05",
      username: "sagar.poudel",
      name: "Sagar Poudel",
      avatar: "",
    },
    tags: [
      { id: "c1d2e3f4-0008-4a00-9a00-000000000008", name: "Flutter", slug: "flutter", description: "Cross-platform mobile apps with Dart", questions_count: 22 },
      { id: "c1d2e3f4-0009-4a00-9a00-000000000009", name: "Career", slug: "career", description: "Jobs, interviews and growth", questions_count: 64 },
    ],
    answers_count: 31,
    upvotes_count: 67,
    is_upvoted_by_me: true,
    created_at: "2026-12-05T13:05:40.000Z",
    updated_at: "2026-12-06T08:15:00.000Z",
  },
]

const topContributors = [{
      "id": 1,
      "name": "Sita Gurung",
      "points": 1820,

    },
    {
      "id": 2,
      "name": "Rohan Thapa",
      "points": 1340,
    },
    {
      "id": 3,
      "name": "Maya Rai",
      "points": 980,
    }
  ]

  return (
    <>
      <Section
        title={"Community Q&A"}
        subtitle={"Ask questions, Share questions, Learn together."}
        className='border '
      >
        <div className="flex flex-col lg:flex-row gap-5 items-center">
          <div className="lg:w-[75%] w-full ">
            <Input
              icon={<FiSearch size={18} />}
              iconPlacement="left"
              placeholder="Search questions..."
            />
          </div>
          <div className="flex gap-4 flex-wrap lg:flex-nowrap">
            <Tag tagType="selected">Newest</Tag>
            <Tag>Most voted</Tag>
            <Tag>Unanswered</Tag>
            <Tag>Solved</Tag>
          </div>
        </div>

        <div className=" flex flex-col gap-4 lg:grid lg:grid-cols-4 mt-5 lg:gap-x-2 ">
          <div className="col-span-3 flex flex-col gap-4">
            {forumQuestions.map((question, index) => {
              return (
                <CommunityCard
                  key={index}
                  title={question.title}
                  upvotes={question.upvotes_count}
                  ansCount={question.answers_count}
                  authorName={question.author.name}
                  uploaddate={question.created_at}
                  tags={question.tags}
                />
              );
            })}
          </div>
          <div className="flex flex-col gap-4 ">
            <div>
              <Button btnType="primary" className="w-full">
                <FaPlus />
                Ask a question
              </Button>
            </div>
            <div className="card flex flex-col gap-3">
              <p className="font-bold">Popular Tags</p>
            
              <div className="flex gap-2">
                <Badge badgeType="draft">#next.js</Badge>
                <Badge badgeType="draft">#react</Badge>
                <Badge badgeType="draft">#python</Badge>
              </div>
              <div className="flex gap-2">
                <Badge badgeType="draft">#sql</Badge>
                <Badge badgeType="draft">#figma</Badge>
                <Badge badgeType="draft">#ielts</Badge>
                <Badge badgeType="draft">#flutter</Badge>
              </div>
              <div className="flex gap-2">
                <Badge badgeType="draft">#excel</Badge>
                <Badge badgeType="draft">#career</Badge>
                <Badge badgeType="draft">#seo</Badge>
              </div>
            </div>
            
            <div className='card flex flex-col gap-2 mb-2 lg:mb-0'>
              <p className='font-bold'>Top contributors</p>
              {
                topContributors.map((topContributor,index)=>{
                  return (
                    <div key={index} className='flex justify-between items-center'>
                      <div className='flex justify-center items-center gap-2'>
                        <div className="h-8 w-8">
                          <Avatar name={topContributor.name} />
                        </div>
                        <span className='font-semibold'>{topContributor.name}</span>
                      </div>
                      <div>
                        <span className='text-[12px] text-gray-500'>{topContributor.points} pts</span>
                      </div>
                    </div>
                  );
                })
              }

            </div>
      
          </div>
        </div>
      </Section>
    </>
  );
}

export default ForumListPage
