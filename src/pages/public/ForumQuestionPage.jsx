import React, { useContext, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import Section from '../../components/ui/Section'
import CommunityCard from '../../components/ui/CommunityCard'
import AnswersCard from '../../components/ui/AnswersCard'
import Button from '../../components/ui/Button'
import Loader from '../../components/ui/Loader'
import api from '../../api/api'
import { AuthContext } from '../../context/AuthContext'
import { forumQuestionAnswers, forumQuestionDetail } from '../../lib/mutationQueries/local'

const ForumQuestionPage = () => {
  const { questionId } = useParams()
  const { user } = useContext(AuthContext)
  const queryClient = useQueryClient()
  const [answerContent, setAnswerContent] = useState("")
  const { data: question, isPending: isQuestionPending } = useQuery(
    forumQuestionDetail(questionId)
  )
  const { data: answersData, isPending: isAnswersPending } = useQuery(
    forumQuestionAnswers(questionId)
  )
  const answers = answersData?.results ?? []
  const answersCount = answersData?.count ?? answers.length

  const postAnswer = useMutation({
    mutationFn: (content) =>
      api
        .post(`/api/forum/questions/${questionId}/answers/`, { content })
        .then((res) => res.data),
    onSuccess: () => {
      toast.success("Answer posted.")
      setAnswerContent("")
      queryClient.invalidateQueries({ queryKey: ["forum-question-answers", questionId] })
      queryClient.invalidateQueries({ queryKey: ["forum-question", questionId] })
      queryClient.invalidateQueries({ queryKey: ["form-questions"] })
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.detail ??
          error?.response?.data?.content?.[0] ??
          "Could not post answer.",
      ),
  })

  const handlePostAnswer = (e) => {
    e.preventDefault()
    if (!user) {
      toast.error("Please log in to post an answer.")
      return
    }
    const content = answerContent.trim()
    if (content.length < 3) {
      toast.error("Answer must be at least 3 characters.")
      return
    }
    postAnswer.mutate(content)
  }

  return (
    <>
      <Section subtitle={"Community / Question"}>
        <div>
          {isQuestionPending ? (
            <Loader label="" />
          ) : question ? (
            <CommunityCard
              key={question.id}
              id={question.id}
              title={question.title}
              content={question.content}
              authorName={question.author?.name ?? ""}
              authorId={question.author?.id}
              uploaddate={question.created_at}
              tags={question.tags ?? []}
              upvotes={question.upvotes_count ?? 0}
              ansCount={question.answers_count ?? 0}
              avatar={question.author?.avatar || null}
              isUpvoted={question.is_upvoted_by_me ?? false}
            />
          ) : (
            <p className="text-sm text-gray-500">Question not found.</p>
          )}
        </div>
      </Section>
      <Section>
        <div>
          <span className='text-xl font-bold'>{answersCount} answers</span>
        </div>
        <div className='mt-4 flex flex-col gap-4'>
          {isAnswersPending && <Loader label="" />}
          {answers.map((answer) => (
            <AnswersCard
              key={answer.id}
              id={answer.id}
              name={answer.author?.name ?? ""}
              avatar={answer.author?.avatar || null}
              authorId={answer.author?.id}
              questionAuthorId={question?.author?.id}
              content={answer.content}
              created_at={answer.created_at}
              upvotes_count={answer.upvotes_count ?? 0}
              isUpvoted={answer.is_upvoted_by_me ?? false}
            />
          ))}
        </div>
        <form onSubmit={handlePostAnswer} className='card flex flex-col gap-3 mt-4'>
          <p className='font-bold text-[14px]'>Your answer</p>
          <div className='w-full h-[7rem] border rounded-xl border-gray-300'>
            <textarea
              value={answerContent}
              onChange={(e) => setAnswerContent(e.target.value)}
              placeholder='write your answer...'
              className='resize-none outline-none w-full h-full p-3'
            />
          </div>
          <div>
            <Button
              type="submit"
              btnType="primary"
              isLoading={postAnswer.isPending}
            >
              Post answer
            </Button>
          </div>
        </form>
      </Section>
    </>
  )
}

export default ForumQuestionPage
