import React, { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Input from '../../components/ui/Input'
import { MdLockOutline } from 'react-icons/md'
import Button from '../../components/ui/Button'

const ResetPasswordConfirmPage = () => {
    const { state } = useLocation()
    const navigate = useNavigate()
    const [code, setCode] = useState('')
    const [password, setPassword] = useState('')

    if (!state?.email) {
        return <Navigate to="/reset-password" replace />
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        
        navigate('/auth', { replace: true })
    }

    return (
        <form onSubmit={handleSubmit} className='flex  flex-col items-center'>
            <div className='text-center'>
                <h2 className='text-[22px] font-bold tracking-tight '>Check your email</h2>
                <p className='text-[13px] mt-1 text-gray-500'>Code sent to {state.email}</p>
            </div>
            <div className='space-y-2.5 w-full mt-2'>
                <Input id={"code"} name="code" label={"Reset code"} className='border-2' placeholder="123456" inputMode="numeric" autoComplete="one-time-code" onChange={(e) => setCode(e.target.value)} />
                <Input type="password" id={"password"} name="password" label={"New password"} className='border-2' placeholder="At least 8 characters" icon={<MdLockOutline size={19} />} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button type='submit' className='w-full mt-5'>
                Set new password
            </Button>
            <Link to={"/reset-password"} className='text-primary-dark hover:underline cursor-pointer font-semibold mt-2.5 ml-auto'>
                Back
            </Link>
        </form>
    )
}

export default ResetPasswordConfirmPage
