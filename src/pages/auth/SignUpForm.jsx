import React, { useState } from 'react'
import Input from '../../components/ui/Input'
import { HiOutlineMail } from 'react-icons/hi'
import { MdLockOutline } from 'react-icons/md'
import Button from '../../components/ui/Button'
import { Link, useNavigate } from 'react-router-dom'


const SignUpForm = () => {
    const navigate = useNavigate()
    const [form, setFormData] = useState({
        fname: "",
        lname: "",
        email: "",
        password: ""
    })
    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }
    const handleSignUp = () => {
        navigate("/verify-email", { state: { email: form.email } })
    }
    return (
        <div className='flex  flex-col items-center'>
            <div className='text-center'>
                <h2 className='text-[22px] font-bold tracking-tight '>Create your account</h2>
                <p className='text-[13px] mt-1 text-gray-500'>Free to join. Start in a minute.</p>
            </div>
            <div className='grid w-full mb-2.5 grid-cols-2 gap-2 mt-3'>
                <Input type="text" id={"fname"} name="fname" label={"First Name"} className='border-2' placeholder="Jhon" value={form.fname} onChange={handleChange}
                />
                <Input type="text" id={"lname"} name="lname" label={"Last Name"} className='border-2' placeholder="Doe" value={form.lname} onChange={handleChange}
                />
            </div>
            <div className='space-y-2.5 w-full'>
                <Input type="email" id={"email"} name="email" label={"Email"} className='border-2' placeholder="jhonDoe@gmail.com" value={form.email} onChange={handleChange} icon={<HiOutlineMail size={19} />
                } />
                <Input type="password" id={"password"} name="password" label={"Password"} className='border-2' value={form.password} onChange={handleChange} placeholder="At least 8 characters" icon={<MdLockOutline size={19} />
                } />
            </div>
            <Button className='w-full mt-5' onClick={handleSignUp}>
                Create account
            </Button>

        </div>
    )
}

export default SignUpForm