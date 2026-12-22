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
import { Link, Outlet } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { forumQuestion } from '../../lib/mutationQueries/local'
import Loader from '../../components/ui/Loader'


const ForumListPage = () => {
const {data:forumQuestions,ispending} = useQuery(
  forumQuestion()
)
if (ispending) return <Loader fullPage={true} label='' />



  return (
    <>
      <Section
        title={"Community Q&A"}
        subtitle={"Ask questions, Share questions, Learn together."}
        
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
            {forumQuestions?.results?.map((question, index) => {
              return (
                <CommunityCard
                  key={question.id}
                  id={question.id}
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
            <Link to="/forum/ask">
              <Button btnType="primary" className="w-full">
                <FaPlus />
                Ask a question
              </Button>
            </Link>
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
            
            
      
          </div>
        </div>
      </Section>
       <Outlet /> 
    </>
  );
}

export default ForumListPage
