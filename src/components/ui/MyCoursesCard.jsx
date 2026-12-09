import React from 'react'
import { Link } from 'react-router-dom'
import Button from './Button'

const MyCoursesCard = ({id,title,trainer_name,thumbnail,progress}) => {
  return (
     <>
      
  <div className="courseCard group flex w-full  flex-col overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
  
    <div className="relative h-[10rem] shrink-0 overflow-hidden">
      <img
        src={thumbnail}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
  
     
    </div>
  
    <div className="flex flex-1 flex-col gap-2 p-4">
  
      <h3 className="mt-1 truncate max-w-[30ch] text-base font-bold  text-slate-900">
        {title}
      </h3>
      <span className='font-semibold text-[12px] text-gray-500'>by {trainer_name}</span>
            <div className='h-2 rounded-2xl w-full bg-gray-300'>
               <div className={`h-full  bg-primary rounded-2xl`} style={{width:progress}}></div>
            </div>
           <span className='font-semibold text-[12px] text-gray-500'>{progress} complete</span>
           <div>
            {
                (progress == "100%") ?
                <Button className='w-full' btnType="primary">View Certificate</Button>:
            <Button className='w-full' btnType="primary">continue</Button>
            }
           </div>

  
    </div>
  </div>
</>
  )
}

export default MyCoursesCard