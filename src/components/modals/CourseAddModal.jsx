import React from 'react'
import Button from '../ui/Button'
import Input from '../ui/Input'

const CourseAddModal = ({ section, cancel }) => (
  <div className='mt-3 ring-primary ring-2 ring-offset-1 rounded-xl border border-gray-200 p-4'>
    <p className='text-[14px] font-semibold'>Add lesson</p>
    <p className='text-[12px] text-gray-400'>
      Section {section.order} · {section.title}
    </p>

    <div className='mt-3 flex flex-col gap-3'>
      <Input
        id={`lesson-title-${section.id}`}
        label='Lesson title'
        placeholder='Building a to-do app'
      />

      <div className='flex items-center justify-between gap-4'>
        <div>
          <p className='text-[13px] font-semibold'>Free preview</p>
          <p className='text-[12px] text-gray-400'>
            Anyone can watch this lesson before buying.
          </p>
        </div>
        <input
          type='checkbox'
          className='size-4 shrink-0 cursor-pointer accent-primary'
        />
      </div>

      <div className='flex items-center justify-between gap-4'>
        <div>
          <p className='text-[13px] font-semibold'>Active</p>
          <p className='text-[12px] text-gray-400'>
            Inactive lessons are hidden from learners.
          </p>
        </div>
        <input
          type='checkbox'
          defaultChecked
          className='size-4 shrink-0 cursor-pointer accent-primary'
        />
      </div>

      <div className='flex justify-end gap-3'>
        <Button btnType='secondary' onClick={cancel}>
          Cancel
        </Button>
        <Button btnType='primary'>Create lesson</Button>
      </div>
    </div>
  </div>
)

export default CourseAddModal
