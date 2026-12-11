import React from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'

const TrainerProfileEditPage = () => {
  const trainerMe = {
  id: "9c2f6a40-7d1e-4b8a-a1d2-0a1b2c3d4e01",
  bio: "Senior frontend engineer teaching practical web development to learners in Nepal.",
  expertise: ["React", "Next.js", "JavaScript"],
  experience_years: 8,
  review: {
    status: "approved",
    rejection_reason: "",
    reviewed_at: "2026-03-20T08:00:00Z",
  },
  suspension: {
    is_suspended: false,
    reason: "",
    suspended_at: null,
  },
  social_links: {
    github: "https://github.com/sitagurung",
    linkedin: "https://linkedin.com/in/sitagurung",
    website: "https://sita.dev",
    youtube: "",
    facebook: "",
    instagram: "",
    x: "",
  },
  user: {
    id: "b7e1a9c0-2d4f-4a6b-8c10-1f2e3d4c5b00",
    username: "sita.gurung",
    name: "Sita Gurung",
    email: "sita@example.com",
    phone_number: "+9779841234567",
    roles: ["USER", "TRAINER"],
    has_trainer_profile: true,
    avatar: "",
  },
  payment_account: "eSewa · 9841234567",
};
  return (
    <>
      <DashboardSectionHeader
        title="Trainer Profile"
        subtitle="Edit what learners see on your public page."
      />
    </>
  )
}

export default TrainerProfileEditPage
