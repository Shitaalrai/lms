import React from 'react'
import Input from '../../components/ui/Input'
import { HiOutlineMail } from 'react-icons/hi'
import { MdLockOutline } from 'react-icons/md'
import Button from '../../components/ui/Button'
import { Link, useNavigate } from 'react-router-dom'
const LoginForm = () => {
    const navigate = useNavigate()
    const handleLogin = ()=>{
       navigate("/verify-email")
    }
    return (
        <div className='flex  flex-col items-center'>
            <div className='text-center'>
                <h2 className='text-[22px] font-bold tracking-tight '>Welcome back</h2>
                <p className='text-[13px] mt-1 text-gray-500'>Log in to keep learning</p>
            </div>
            <div className='space-y-2.5 w-full mt-2'>
                <Input type="email" id={"email"} name="email" label={"Email"} className='border-2' placeholder="jhonDoe@gmail.com" icon={<HiOutlineMail size={19} />
                } />
                <Input type="password" id={"password"} name="password" label={"Password"} className='border-2' placeholder="•••••••••••" icon={<MdLockOutline size={19} />
                } />
            </div>
            <Button className='w-full mt-5' onClick={handleLogin}>
                Log in
            </Button>
            <Link to={"/reset-password"} className='text-primary-dark hover:underline cursor-pointer font-semibold mt-2.5 ml-auto'>
                Forgot password?
            </Link>
        </div>
    )
}

export default LoginForm