import React, { useContext } from 'react'
import Button from '../../components/ui/Button'
import { AuthContext } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import { FiBook, FiCheckCircle, FiClock, FiPlayCircle } from 'react-icons/fi'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6'

const DashboardPage = () => {
  const { user } = useContext(AuthContext)
  const learnerStats = [
    { id: 'enrolled', label: 'Courses enrolled', value: 6, icon: FiBook },
    { id: 'progress', label: 'In progress', value: 6, icon: FiPlayCircle },
    { id: 'completed', label: 'Completed', value: 2, icon: FiCheckCircle },
    { id: 'pending', label: 'Pending payments', value: 1, icon: FiClock },
  ]
  return (
    <div>
      <div className=" flex items-center justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-bold tracking-wide">Welcome back, {user.name}</h2>
          <p className='text-[14px] text-gray-500'> Pick up where you left off. </p>

        </div>
        <Link to={"/courses"}>
          <Button btnType='primary'>Browse courses</Button>
        </Link>

      </div>

      <div className='grid grid-cols-4 gap-6 py-6'>
        {
          learnerStats.map(({ id, label, value, icon: Icon }) => {
            return (
              <div className='card h-40'>
                <div className='flex justify-between items-center'>
                  <span className='text-[15px] text-gray-500 font-semibold'>
                    {label}
                  </span>
                  <div className=' h-[34px] w-[34px] flex justify-center items-center rounded-lg  bg-primary/10 text-primary'>
                    <Icon size={20}/>
                  </div>
                </div>
                <div className='mt-5'>
                  <p className='text-3xl font-semibold'>
                    {value}
                  </p>
                </div>
              </div>
            )
          })
        }
      </div>

      <div>
        <div className='flex justify-between items-center'>
          <h2 className="text-[22px] font-bold tracking-wide">Continue learning</h2>
          <Link
            to={"courses"} className='text-[14px] text-sm font-semibold inline-flex items-center gap-1.5 text-primary hover:text-primary-dark'> All my courses <FaArrowRight size={14} /> </Link>

        </div>
      </div>
    </div>
  )
}

export default DashboardPage
