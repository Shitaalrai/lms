import React, { useRef, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { MdLockOutline } from 'react-icons/md'
import { useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import api from '../../api/api'

const VerifyEmailPage = () => {
  const { state } = useLocation()
  if (!state?.email) {
    return <Navigate to={"/auth"} state={{ tab: "signup" }} />
  }
  const navigate = useNavigate()
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const otpInput = useRef([]);
  const submitOtp =  useMutation({
    mutationFn: (credentials) => api.post("/api/auth/verify-email/",credentials).then((r) => r.data),
    onSuccess: () => {
      toast.success("Email verified please login.")
      navigate("/auth", { state: "login" })
    },
    onError: (err) => {
      console.log(err);

      const errResponse = err?.response?.data?.error?.message || "Something went wrong!"
      toast.error(errResponse)
    }
  })
  const resendOtp = useMutation({
    mutationFn:(credentials)=>api.post("/api/auth/resend-email-verification/",credentials).then((r)=>r.data),
     onSuccess: () => {
      toast.success("Otp resend please check your mail.")
    },
    onError: (err) => {
      console.log(err);
      const errResponse = err?.response?.data?.error?.message || "Something went wrong!"
      toast.error(errResponse)
    }
  })
  const handleChange = (otpBox, index) => {
    setOtp((prev) =>
      prev.map((e, i) => {
        if (i === index) return otpBox.target.value;
        return e;
      }),
    );
    if (otp[index].length > 0) {
      otpInput.current[index - 1]?.focus();
    } else {
      otpInput.current[index + 1]?.focus();
    }

  };

  return (
    <form onSubmit={(e) => {
      e.preventDefault()
      if (otp.join("").length < 6) {
        otpInput.current?.forEach((o) => {
          if (o) o.style.borderColor = "red";
        });
        return
      }
      submitOtp.mutate({email:state?.email,otp:otp.join("")})
    }} className='flex  flex-col items-center'>
      <div className='text-center'>
        <h2 className='text-[22px] font-bold tracking-tight '>Check your email</h2>
        <p className='text-[13px] mt-1 text-gray-500'>Code sent to {state?.email || "garenahehe@proton.me"}</p>
      </div>
      <div className='grid grid-cols-6 gap-4 mt-4  '>
        {
          otp.map((item, index) => <Input type="text"
            maxLength={1}
            name="otp"
            id={"otp" + index}
            key={index}
            ref={(e) => (otpInput.current[index] = e)}
            value={item}
            onChange={(e) => handleChange(e, index)} className='text-2xl! text-center!  h-15!' />)
        }

      </div>
      <Button className='w-full mt-5' type='submit' isLoading={submitOtp.isPending || resendOtp.isPending}>
        Verify email
      </Button>
      <div className=' font-semibold mt-2.5'>
        Didn't get it?
        <Button btnType='ghost' className='ml-2' type='button' isLoading={resendOtp.isPending} onClick={()=>{
          resendOtp.mutate({email:state.email})
        }}>
          <span className='text-primary-dark  hover:underline cursor-pointer'>
            Resend code
          </span>
        </Button>
      </div>
    </form>
  )
}

export default VerifyEmailPage
