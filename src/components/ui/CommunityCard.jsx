import React from 'react'
import { IoArrowUpSharp } from "react-icons/io5";
import Avatar from './Avatar';
import Badge from './Badge';
import { Link } from 'react-router-dom';
import { formattedDate } from '../../pages/help/helper';
import { FiMessageSquare } from 'react-icons/fi';

export const CommunityMini = ({ q }) => {
  const { id, title, tags = [], answers_count, author, created_at } = q;

  return (
    <Link
      to={`/forum/${id}`}
      className="flex gap-3 rounded-xl p-3 transition-colors duration-300 hover:bg-gray-50"
    >
      

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <p className="line-clamp-2 text-sm font-semibold leading-snug">{title}</p>

        

        <div className="flex items-center gap-2 text-[12px] text-gray-500">
          <div className="size-8">
            <Avatar name={author.name} />
          </div>
          <span className="truncate">{author.name}</span>
          <span>·</span>
          <span className="shrink-0">{formattedDate(created_at)}</span>

          {answers_count > 0 && (
            <span className="ml-auto flex shrink-0 items-center gap-1 font-semibold text-gray-500">
              <FiMessageSquare size={12} />
              {answers_count}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

const CommunityCard = ({ id, title, upvotes, tags = [], ansCount, authorName, uploaddate }) => {

  return (
    <div className="card flex justify-between ">
      <div className="flex gap-6 ">
        <div className="flex flex-col items-center border-r border-gray-200 pr-1 md:px-4 text-[12px]">
          <IoArrowUpSharp size={20} className="text-violet-600" />
          <p className="font-bold text-xl">{upvotes}</p>
          <p className="text-gray-500 md:text-[14px]">votes</p>
        </div>
        <div className=" flex flex-col gap-3  w-[9rem] md:w-auto">
          <Link to={`/forum/${id}`}>
            <span className='md:text-xl font-bold hover:text-primary transition-colors duration-300 ease-in-out'>{title}</span>
          </Link>
          <div className='flex gap-2 flex-wrap'>
            {
              tags.map((tag, index) => {
                return (
                  <Badge badgeType="featured" key={index}>#{tag.name}</Badge>
                )
              }
              )
            }
          </div>
          <div className='flex items-center gap-2 text-gray-500 text-[10px] md:text-[14px]'>
            <div className="h-8 w-8">
              <Avatar name={authorName} />
            </div>
            <p>{authorName}</p>
            <p>{formattedDate(uploaddate)}</p>
          </div>
        </div>
      </div>
      {
        (ansCount) &&
        (<div className="flex flex-col items-center pr-2 md:px-4 gap-3">

          <div className='flex flex-col items-center'>
            <p className="font-bold text-xl text-green-600">{ansCount}</p>
            <p className="text-green-500 text-[14px]">answers</p>
          </div>
          <Badge badgeType="published" className="!font-bold">Solved</Badge>
        </div>)
      }
    </div>
  );
}

export default CommunityCard