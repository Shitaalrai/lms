import React, { useContext, useState } from 'react'
import Input from '../../components/ui/Input'
import { HiOutlineMail } from 'react-icons/hi'
import { MdLockOutline } from 'react-icons/md'
import Button from '../../components/ui/Button'
import { Link, useNavigate } from 'react-router-dom'
import api from '../../api/api'
import Loader from '../../components/ui/Loader'
import { FaEye, FaEyeSlash } from 'react-icons/fa6'
import toast from 'react-hot-toast'
import { RoleDashboard } from '../../routes/RoleRoute'
import { AuthContext } from '../../context/AuthContext'

const LoginForm = () => {
    const { login } = useContext(AuthContext)

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })
    const [loading, setIsLoading] = useState(false)
    const [showPassword, setIsPassword] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        try {
            const loginRes = await api.post("/api/auth/login/", formData)
            console.log(loginRes.data);
            const getUser = loginRes.data.user
            const getToken = loginRes.data.token
            login(getUser, getToken)
            toast.success("Login successful")
        } catch (err) {
            console.log(err);
            const errResponse = err?.response?.data?.error?.message || "Something went wrong!"
            toast.error(errResponse)

        } finally {
            setIsLoading(false)
        }


    }

    return (
        <form onSubmit={handleSubmit} className='flex flex-col items-center w-full'>
            <div className='text-center'>
                <h2 className='text-[22px] font-bold tracking-tight'>
                    Welcome back
                </h2>
                <p className='text-[13px] mt-1 text-gray-500'>
                    Log in to keep learning
                </p>
            </div>

            <div className='space-y-2.5 w-full mt-2'>
                <Input
                    type="email"
                    id="email"
                    name="email"
                    label="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className='border-2'
                    placeholder="jhonDoe@gmail.com"
                    icon={<HiOutlineMail size={19} />}
                />

                <Input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    label="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className='border-2'
                    placeholder="•••••••••••"
                    icon={<MdLockOutline size={19} />}
                    iconRight={
                        <button className='flex items-center cursor-pointer' type='button' onClick={(e) => {
                            e.stopPropagation()
                            setIsPassword(prev => !prev)
                        }}>
                            {
                                showPassword ? <FaEyeSlash size={19} /> : <FaEye size={19} />
                            }
                        </button>
                    }
                />
            </div>

            <Button type="submit" className='w-full mt-5 ' disabled={loading}>
                {
                    loading ? <Loader label='' /> : "Log in"
                }
            </Button>

            <Link
                to="/reset-password"
                className='text-primary-dark hover:underline cursor-pointer font-semibold mt-2.5 ml-auto'
            >
                Forgot password?
            </Link>
        </form>
    )
}

export default LoginForm