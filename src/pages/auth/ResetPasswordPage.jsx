import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Input from '../../components/ui/Input'
import { HiOutlineMail } from 'react-icons/hi'
import Button from '../../components/ui/Button'

const ResetPasswordPage = () => {
    const [email, setEmail] = useState('')
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        // navigate('/reset-password/confirm', { state: { email } })
    }

    return (
        <form onSubmit={handleSubmit} className='flex  flex-col items-center'>
            <div className='text-center'>
                <h2 className='text-[22px] font-bold tracking-tight '>Reset your password</h2>
                <p className='text-[13px] mt-1 text-gray-500'>Enter your email to receive a reset code</p>
            </div>
            <div className='space-y-2.5 w-full mt-2'>
                <Input type="email" id={"email"} name="email" label={"Email"} className='border-2' placeholder="jhonDoe@gmail.com" icon={<HiOutlineMail size={19} />} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <Button type='submit' className='w-full mt-5'>
                Send reset code
            </Button>
            <Link to={"/auth"} className='text-primary-dark hover:underline cursor-pointer font-semibold mt-2.5 ml-auto'>
                Back to log in
            </Link>
        </form>
    )
}

export default ResetPasswordPage
