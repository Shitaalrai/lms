import React, { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Input from '../../components/ui/Input'
import { MdLockOutline } from 'react-icons/md'
import Button from '../../components/ui/Button'
import { useMutation } from '@tanstack/react-query'
import api from '../../api/api'
import toast from 'react-hot-toast'

const ResetPasswordConfirmPage = () => {
    const { state } = useLocation();
    const { email } = state ?? {};
    const navigate = useNavigate()
    const [code, setCode] = useState(null)
    const [password, setPassword] = useState(null)
    const [resetToken, setResetToken] = useState(null)

    if (!email) {
        return <Navigate to="/reset-password" replace />
    }


    const verifyOTP = useMutation({
        mutationFn: (credentials) => api.post("/api/auth/password-reset/verify/", credentials).then((r) => r.data),
        onSuccess: (data) => {
            setResetToken(data.reset_token)
            toast.success("OTP verified successfully.")
        },
        onError: (err) => {
            const otpErr = err?.response?.data?.error?.message || "Something went wrong."
            toast.error(otpErr)

        }
    })
    const changePassword = useMutation({
        mutationFn: (credentials) => api.post("/api/auth/password-reset/confirm/", credentials).then((r) => r.data),
        onSuccess: (data) => {
            toast.success("Password changed successfully, Please log in .")
            navigate('/auth', { replace: true })
        },
        onError: (err) => {
            const message = err?.response?.data?.error.message ?? 'Something went wrong';
            toast.error(message);
        }
    })
    const handleResetAction = () => {
        if (!resetToken && code) {
            verifyOTP.mutate({ email, otp: code })

        }
        if (resetToken && password) {
            changePassword.mutate({ reset_token: resetToken, new_password: password })
        }
    }
    return (
        <div className='flex  flex-col items-center'>
            <div className='text-center'>
                <h2 className='text-[22px] font-bold tracking-tight '>Check your email</h2>
                <p className='text-[13px] mt-1 text-gray-500'>Code sent to {state.email}</p>
            </div>
            <div className='space-y-2.5 w-full mt-2'>
                <Input id={"code"} name="code" label={"Reset code"} className='border-2' placeholder="123456" inputMode="numeric" autoComplete="one-time-code" onChange={(e) => setCode(e.target.value)} />
                {
                    resetToken &&
                    <Input type="password" id={"password"} name="password" label={"New password"} className='border-2' placeholder="At least 8 characters" icon={<MdLockOutline size={19} />} onChange={(e) => setPassword(e.target.value)} />
                }
            </div>
            <Button type='submit' className='w-full mt-5' onClick={handleResetAction} isLoading={verifyOTP.isPending || changePassword.isPending}>
                {resetToken ? "Set new password" : "Verify otp"}
            </Button>
            <Link to={"/reset-password"} className='text-primary-dark hover:underline cursor-pointer font-semibold mt-2.5 ml-auto'>
                Back
            </Link>
        </div>
    )
}

export default ResetPasswordConfirmPage
