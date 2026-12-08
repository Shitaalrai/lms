import React from 'react'
import { IoArrowUpSharp } from 'react-icons/io5'
import Avatar from './Avatar';
import { formatDistanceToNowStrict } from 'date-fns';


const AnswersCard = ({id, title,name,content,created_at,upvotes_count}) => {
  
  return (
    <div className="card flex justify-between ">
      <div className="flex gap-6 ">
        <div className="flex flex-col items-center  pr-1 md:px-4 text-[12px]">
          <IoArrowUpSharp size={20} className="text-violet-600" />
          <p className="font-bold text-xl">{upvotes_count}</p>
          <p className="text-gray-500 md:text-[14px]">votes</p>
        </div>
        <div className='flex flex-col gap-4 '>
          <div className='flex justify-between items-center'>
              <div className='flex items-center gap-2'>
                <div className="size-8">
                  <Avatar name={name} />
                </div>
                <span className='font-bold'>{name}</span>
              </div>
              <div className='text-[12px] text-gray-500 pr-3'>
                 <p>{formatDistanceToNowStrict(new Date(`${created_at}`), { addSuffix: true })}</p>
              </div>
          </div>
          <div className='font-normal'>
            {content}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnswersCard