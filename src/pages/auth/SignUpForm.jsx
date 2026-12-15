import React, { useState } from 'react'
import Input from '../../components/ui/Input'
import { HiOutlineMail } from 'react-icons/hi'
import { MdLockOutline } from 'react-icons/md'
import Button from '../../components/ui/Button'
import { Link, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { registerMutation } from '../../lib/mutationQueries/auth'
import Loader from '../../components/ui/Loader'
import { FaEye, FaEyeSlash } from 'react-icons/fa6'


const SignUpForm = () => {
    const navigate = useNavigate()
    const [form, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: ""
    })
        const [showPassword, setIsPassword] = useState(false)
    
    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }
    const handleRegister = useMutation(registerMutation(navigate))
    const handleSubmit = (e) => {
        e.preventDefault()
        handleRegister.mutate(form)
    }
    return (
        <form onSubmit={handleSubmit} className='flex  flex-col items-center'>
            <div className='text-center'>
                <h2 className='text-[22px] font-bold tracking-tight '>Create your account</h2>
                <p className='text-[13px] mt-1 text-gray-500'>Free to join. Start in a minute.</p>
            </div>

            <div className='space-y-2.5 w-full'>
                <Input type="text" id={"name"} name="name" label={"Name"} className='border-2' placeholder="Jhon Doe" value={form.name} onChange={handleChange}
                />

                <Input type="email" id={"email"} name="email" label={"Email"} className='border-2' placeholder="jhonDoe@gmail.com" value={form.email} onChange={handleChange} icon={<HiOutlineMail size={19} />
                } />
                <Input type={showPassword ? "text" : "password"}
                    id={"password"} name="password" label={"Password"} className='border-2' value={form.password} onChange={handleChange} placeholder="At least 8 characters" icon={<MdLockOutline size={19} iconRight={
                        <button className='flex items-center cursor-pointer' type='button' onClick={(e) => {

                            setIsPassword(prev => !prev)
                        }}>
                            {
                                showPassword ? <FaEyeSlash size={19} /> : <FaEye size={19} />
                            }
                        </button>
                    } />
                    } />
                <Input type="text" id={"phone"} name="phone" label={"Phone"} className='border-2' value={form.phone} onChange={handleChange} placeholder="e.g. +977-9844546644" icon={<MdLockOutline size={19} />
                } />
            </div>
            <Button className='w-full mt-5' type='submit' disabled={handleRegister.isPending}>
                {
                    handleRegister.isPending ? <Loader label='' /> : "Register"
                }
            </Button>

        </form>
    )
}

export default SignUpForm