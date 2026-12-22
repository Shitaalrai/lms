import React from 'react'
import Section from '../../components/ui/Section'
import Input from '../../components/ui/Input'
import { FiSearch } from 'react-icons/fi'
import Tag from '../../components/ui/Tag'
import CommunityCard from '../../components/ui/CommunityCard'
import Button from '../../components/ui/Button'
import { FaPlus } from "react-icons/fa6";
import Badge from '../../components/ui/Badge'
import { Link, Outlet } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { forumQuestion, forumTags } from '../../lib/mutationQueries/local'
import Loader from '../../components/ui/Loader'


const ForumListPage = () => {
  const { data: forumQuestions, isPending } = useQuery(
    forumQuestion()
  )
  const { data: forumTagsData, isPending: isTagsPending } = useQuery(
    forumTags()
  )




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
            {
              isPending && (<div className='flex justify-center items-center flex-1'>
                <Loader fullPage={true} label='' />
              </div>)
            }
            {forumQuestions?.results?.map((question) => {
              return (
                <CommunityCard
                  key={question.id}
                  id={question.id}
                  title={question.title}
                  content={question.content}
                  upvotes={question.upvotes_count ?? 0}
                  ansCount={question.answers_count ?? 0}
                  authorName={question.author?.name ?? ""}
                  authorId={question.author?.id}
                  uploaddate={question.created_at}
                  tags={question.tags ?? []}
                  avatar={question.author?.avatar || null}
                  isUpvoted={question.is_upvoted_by_me ?? false}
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

              <div className="h-[116px] w-full overflow-y-auto">
                {isTagsPending ? (
                  <div className="flex h-full items-center justify-center">
                    <Loader size="sm" label="" />
                  </div>
                ) : (
                  <div className="flex flex-wrap content-start gap-2">
                    {(forumTagsData?.results ?? []).slice(0, 10).map((tag) => (
                      <Badge key={tag.id} badgeType="draft">
                        #{tag.slug ?? tag.name}
                      </Badge>
                    ))}
                    {!forumTagsData?.results?.length && (
                      <p className="text-[12px] text-gray-400">No tags yet.</p>
                    )}
                  </div>
                )}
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
