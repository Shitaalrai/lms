import React, { useState } from 'react'
import LoginForm from './LoginForm'
import SignUpForm from './SignUpForm'
import { useLocation } from 'react-router-dom';

const AuthPage = () => {
  const location = useLocation();
  const { tab } = location.state || {}

  const [activeTab, setActiveTab] = useState(tab ?? "login")
  const handleAuth = (tab) => {
    setActiveTab(tab)
  }
  return (
    <div className='flex w-[460px]  flex-col gap-4 rounded-2xl border border-[#E6E8F0] bg-white p-9 shadow-[0_4px_24px_rgba(20,20,43,0.06)]'>
      <div className="flex gap-2 rounded-xl bg-slate-100 p-1">
        <button
          onClick={() => handleAuth('login')}
          className={`flex-1 cursor-pointer rounded-[9px] py-2.5 text-sm font-semibold transition-all duration-300 ${activeTab === 'login'
            ? 'bg-white text-[#14142B] shadow-sm'
            : 'text-[#6B6F85]'
            }`}
        >
          Log in
        </button>

        <button
          onClick={() => handleAuth('signup')}
          className={`flex-1 cursor-pointer rounded-[9px] py-2.5 text-sm font-semibold transition-all duration-300 ${activeTab === 'signup'
            ? 'bg-white text-[#14142B] shadow-sm'
            : 'text-[#6B6F85]'
            }`}
        >
          Sign up
        </button>
      </div>
      <div className='flex min-h-[360px] flex-col'>
        {activeTab === 'login' ? <LoginForm /> : <SignUpForm />}
      </div>
    </div>
  )
}

export default AuthPage
