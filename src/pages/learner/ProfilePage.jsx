import React, { useContext, useState } from "react";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import Button from "../../components/ui/Button";
import { IoCloudUploadOutline } from "react-icons/io5";
import Input from "../../components/ui/Input";
import { MdLockOutline } from "react-icons/md";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../../api/api";
import Loader from "../../components/ui/Loader";
import Avatar from "../../components/ui/Avatar";
import toast from "react-hot-toast";
import { refreshUser } from "../trainer/TrainerProfileEditPage";
import { AuthContext } from "../../context/AuthContext";
import { getLearnerProfile } from "../../lib/mutationQueries/learner";



const LearnerProfileEditPage = ({ data }) => {
  const { updateUser } = useContext(AuthContext)

  const [form, setForm] = useState({
    name: data?.name || '',
    username: data?.username || '',
    phone_number: data?.phone_number || '',
  })
  const [IsAvatar, setIsAvatar] = useState(data.avatar || null)

  const queryClient = useQueryClient()
  const updateProfile = useMutation({
    mutationFn: async (data) => {
      await api.patch('/api/profile/me/', data)

      if (IsAvatar instanceof File) {
        const uploadAvatar = new FormData()
        uploadAvatar.append("avatar", IsAvatar)
        await api.patch('/api/profile/me/', uploadAvatar)
      }
    },
    onSuccess: async () => {
      toast.success('Profile updated.')
      queryClient.invalidateQueries({ queryKey: ['learner-profile'] })
      try {
        await refreshUser(updateUser, queryClient)
      } catch {
        toast.error('Saved, but could not refresh your info. Reload the page.')
      }

    },
    onError: (err) => {
      console.log(err);
      toast.error("Couldn't update profile")
    }
  })
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  };

  const handleSubmit = (e) => {
    e.preventDefault()
    updateProfile.mutate({
      name: form.name,
      username: form.username,
      phone_number: form.phone_number,


    })
  }
  const avatarPreview =
    () => IsAvatar instanceof File
      ? URL.createObjectURL(IsAvatar)
      : IsAvatar
  return (
    <>
      <DashboardSectionHeader
        title="Profile & Settings"
        subtitle="Manage your account details."
        className="mb-4"
      />

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-full flex flex-col gap-4">
          <form onSubmit={handleSubmit} className="w-full flex flex-col justify-center gap-3 card">
            <h1 className="font-bold text-lg">Public profile</h1>


            <div className="flex items-center gap-2 ">
              <div className="size-18 text-2xl">
                {IsAvatar ? (
                  <img
                    src={avatarPreview()}
                    alt="avatar-preview"
                    className="min-w-full min-h-full object-contain rounded-full"

                  />
                ) : (
                  <div className="size-18">
                    <Avatar name={data.name} />
                  </div>
                )}
              </div>
              <div className="flex gap-2.5">
                <div className="flex flex-col items-center gap-1">
                  <label >
                    <span className="btn btn-secondary mb-2" >
                      <IoCloudUploadOutline size={18} /> {IsAvatar ? "Change avatar" : "Set your avatar"}
                    </span>
                    <p className="text-gray-400 text-[12px]">
                      JPG or PNG, up to 2 MB.
                    </p>
                    <input
                      type='file'
                      name='avatar'
                      id='avatar'
                      accept='image/*'
                      className='hidden'
                      onChange={(e) => setIsAvatar(e.target.files?.[0] ?? null)}

                    />
                  </label>
                </div>
                {/* <Button btnType="secondary" onClick={() => removeAvatar.mutate()} isLoading={removeAvatar.isPending}>Remove</Button> */}
              </div>
            </div>



            <div>
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    id="name"
                    name="name"
                    label={"Name"}
                    placeholder="John"
                    value={form.name}
                    onChange={handleChange}

                  />
                  <Input
                    id="username"
                    name="username"
                    label={"Username"}
                    value={form.username}
                    onChange={handleChange}

                    placeholder="Willson@hero"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-2">

                    <Input
                      id="phone_number"
                      name="phone_number"
                      label={"Phone"}
                      placeholder="e.g. +977 98XXXXXXX"
                      value={form.phone_number}
                      onChange={handleChange}

                    />
                    <Input
                      id="email"
                      name="email"
                      label={"Email"}
                      value={data?.email || ""}
                      disabled
                      placeholder="John@example.com"

                    />
                  </div>
                  <div>
                    <Button btnType="primary" type="submit" isLoading={updateProfile.isPending}>Save changes</Button>
                  </div>

                </div>
              </div>
            </div>
          </form>

          <div className="card flex flex-col gap-2.5">
            <h2 className="text-[20px] font-bold tracking-wide">
              Change password
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              <div>
                <Input
                  type="password"
                  id={"current"}
                  name="current"
                  label={"Current Password"}
                  className="border-2"
                  placeholder="•••••••••••"
                  icon={<MdLockOutline size={19} />}
                />
              </div>
              <div>
                <Input
                  type="password"
                  id={"new"}
                  name="new"
                  label={"New Password"}
                  className="border-2"
                  placeholder="•••••••••••"
                  icon={<MdLockOutline size={19} />}
                />
              </div>
              <div>
                <Input
                  type="password"
                  id={"confirm"}
                  name="confirm"
                  label={"Confirm Password"}
                  className="border-2"
                  placeholder="•••••••••••"
                  icon={<MdLockOutline size={19} />}
                />
              </div>
            </div>
          </div>


        </div>
      </div>
    </>
  );
}
const ProfilePage = () => {
  const { data, isPending } = useQuery(getLearnerProfile())
  if (isPending) return <Loader label="" fullPage={true} />
  return <LearnerProfileEditPage data={data} />

};

export default ProfilePage;
