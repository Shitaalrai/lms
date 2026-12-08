import React from 'react'
import { IoArrowUpSharp } from "react-icons/io5";
import Avatar from './Avatar';
import { formatDistanceToNowStrict } from "date-fns";
import Badge from './Badge';
import { Link } from 'react-router-dom';



const CommunityCard = ( {id, title, upvotes, tags=[], ansCount, authorName, uploaddate }) => {
  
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
                tags.map((tag,index)=>{
                    return(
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
              <p>{formatDistanceToNowStrict(new Date(`${uploaddate}`), { addSuffix: true })}</p>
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