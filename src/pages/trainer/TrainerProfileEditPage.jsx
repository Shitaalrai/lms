import React, { useContext, useState } from "react";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { IoCloudUploadOutline } from "react-icons/io5";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import { DateFormat } from "../learner/MyOrdersPage";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../../api/api";
import Loader from "../../components/ui/Loader";
import toast from "react-hot-toast";
import { AuthContext } from "../../context/AuthContext";
import { CiFlag1 } from "react-icons/ci";

const TrainerProfileForm = ({ data }) => {
  const { updateUser } = useContext(AuthContext)
  const [form, setForm] = useState({
    name: data?.user?.name || '',
    username: data?.user?.username || '',
    phone_number: data?.user?.phone_number || '',
    bio: data?.bio || '',
    expertise: data?.expertise?.join(",") || '',
    experience_years: data?.experience_years || 0,
    github: data?.social_links?.github || '',
    linkedin: data?.social_links?.linkedin || '',
    website: data?.social_links?.website || '',
    youtube: data?.social_links?.youtube || '',
    facebook: data?.social_links?.facebook || '',
    instagram: data?.social_links?.instagram || '',
    x: data?.social_links?.x || '',
  })
  const [IsAvatar, setIsAvatar] = useState(data.user.avatar || null)
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  };

  const queryClient = useQueryClient()
  const updateProfile = useMutation({
    mutationFn: async (data) => {
      await api.patch('/api/trainer/me/', data)

      if (IsAvatar instanceof File) {
        const uploadAvatar = new FormData()
        uploadAvatar.append("avatar", IsAvatar)
        await api.patch('/api/trainer/me/', uploadAvatar)
      }
    },
    onSuccess: async () => {
      toast.success('Profile updated.')
      queryClient.invalidateQueries({ queryKey: ['trainer-profile'] })
      try {
        await refreshUser(updateUser,queryClient)
      } catch {
        toast.error('Saved, but could not refresh your info. Reload the page.')
      }

    },
    onError: (err) => {
      console.log(err);
      toast.error("Couldn't update profile")
    }
  })
  const removeAvatar = useMutation({
    mutationFn: () =>
      api.patch('/api/profile/me/', { avatar: null }).then((res) => res.data),
    onSuccess: async () => {
      toast.success('Avatar removed.')
      queryClient.invalidateQueries({ queryKey: ['trainer-profile'] })
      setIsAvatar(null)
      try {
        await refreshUser(updateUser,queryClient)
      } catch {
        toast.error('Saved, but could not refresh your info. Reload the page.')
      }
    },
    onError: () => toast.error('Could not remove avatar.'),
  })
  const avatarPreview =
    () => IsAvatar instanceof File
      ? URL.createObjectURL(IsAvatar)
      : IsAvatar


  const handleSubmit = (e) => {
    e.preventDefault()
    updateProfile.mutate({
      name: form.name,
      username: form.username,
      phone_number: form.phone_number,
      bio: form.bio,
      expertise: form.expertise.split(","),
      experience_years: Number(form.experience_years) || 0,
      social_links: {
        github: form.github.trim() || null,
        linkedin: form.linkedin.trim() || null,
        website: form.website.trim() || null,
        youtube: form.youtube.trim() || null,
        facebook: form.facebook.trim() || null,
        instagram: form.instagram.trim() || null,
        x: form.x.trim() || null,
      },
    })

  }
 const {is_suspended,reason} = data.suspension ?? {}
  return (
    <>
      <DashboardSectionHeader
        title="Trainer Profile"
        subtitle="Edit what learners see on your public page."
        className="mb-4"
      />
         {
          is_suspended && (<div className="flex flex-col rounded-2xl border border-[#E6E8F0] bg-orange-200/70 p-4 mt-2 mb-4">
              <div className="flex items-center gap-2">
                <span>
                  <CiFlag1 size={20} color="red" />
                </span>
                <div>
                  <p className="text-red-600 text-md font-bold">
                    Your profile has been suspended.
                  </p>
                  <p className="text-[14px] text-gray-700 font-semibold">
                    Reason: {reason}
                  </p>
                </div>
              </div>
            </div>)
         }
      <div className="flex gap-6">
        <form onSubmit={handleSubmit} className="w-full">
          <div className="flex flex-col gap-4">
            <div className="w-full flex flex-col justify-center gap-3 card">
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
                      <Avatar name={form.name} />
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
                  <Button btnType="secondary" onClick={() => removeAvatar.mutate()} isLoading={removeAvatar.isPending}>Remove</Button>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    onChange={handleChange}
                    id="name"
                    name="name"
                    label={"Full name"}
                    placeholder="John"
                    value={form.name}
                  />
                  <Input
                    onChange={handleChange}
                    id="username"
                    name="username"
                    label={"Username"}
                    placeholder="Willson@hero"
                    value={form.username}
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      onChange={handleChange}
                      id="phone"
                      name="phone_number"
                      label={"Phone"}
                      placeholder="+977 98XXXXXXX"
                      value={form.phone_number}
                    />
                    <Input
                      onChange={handleChange}
                      id="experience"
                      name="experience_years"
                      label={"Experience(years)"}
                      placeholder="8"
                      value={form.experience_years}
                    />
                  </div>
                  <div className="">
                    <Input
                      onChange={handleChange}
                      id="expertise"
                      name="expertise"
                      label={"Expertise"}
                      placeholder="React,Next.js,Javascript"
                      value={form.expertise}
                    />
                  </div>
                  <div>
                    <label htmlFor="bio" className="mb-1.5 block text-[13px] font-semibold text-slate-900">
                      Bio
                    </label>
                    <textarea
                      id="bio"
                      name="bio"
                      rows={4}
                      value={form.bio}
                      onChange={handleChange}
                      placeholder="Computer science student learning web development."
                      className="w-full resize-none rounded-[10px] border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-[border-color,box-shadow] placeholder:text-slate-500 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60 focus:shadow-[0_0_12px_rgba(148,163,184,0.35)]"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="card flex flex-col gap-2.5 ">
              <h2 className="text-[20px] font-bold tracking-wide">
                Social links
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <Input
                    onChange={handleChange}
                    type="text"
                    id={"website"}
                    name="website"
                    label={"Website"}
                    className="border-2"
                    placeholder="https://sita.dev"
                    value={form.website}
                  />
                </div>
                <div>
                  <Input
                    onChange={handleChange}
                    type="text"
                    id={"linkedin"}
                    name="linkedin"
                    label={"Linkedin"}
                    className="border-2"
                    placeholder="linkedin.com/in/sitagurung"
                    value={form.linkedin}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <Input
                    type="text"
                    onChange={handleChange}
                    id={"github"}
                    name="github"
                    label={"Github"}
                    className="border-2"
                    placeholder="github.com/sita.dev"
                    value={form.github}
                  />
                </div>
                <div>
                  <Input
                    type="text"
                    onChange={handleChange}
                    id={"youtube"}
                    name="youtube"
                    label={"Youtube"}
                    className="border-2"
                    placeholder="Add link"
                    value={form.youtube}
                  />
                </div>
              </div>
            </div>
            <div>
              <Button btnType="primary" type="submit" isLoading={updateProfile.isPending}>Save changes</Button>
            </div>
          </div>
        </form>
        <div className="h-fit flex flex-col gap-4 w-[28rem]">
          <div className=" card flex flex-col gap-2 w-full">
            <h1 className="font-bold text-md">Trainer status</h1>
            <div className="flex items-center gap-2">
              <Badge badgeType="published" className="capitalize">{data?.review?.status}</Badge>
              {
                is_suspended &&  <Badge badgeType="rejected">Suspended</Badge>
              }

            </div>
          </div>
          <div className=" card flex flex-col gap-2  w-full">
            <h1 className="font-bold text-md">See your public page</h1>
            <p className="text-[12px] font-semibold text-gray-600">
              This is how learners see you.
            </p>
            <Link to={`/trainers/${data?.user?.username}`}>
              <Button>View your profile</Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

const TrainerProfileEditPage = () => {
  const { data, isPending } = useQuery({
    queryKey: ["trainer-profile"],
    queryFn: () => api.get("/api/trainer/me/").then((r) => r.data)
  })

  if (isPending) {
    return <Loader label="" fullPage={true} />;
  }

  return <TrainerProfileForm data={data} />;
};
export const refreshUser = async (updateUser, queryClient) => {
  const res = await api.get('/api/profile/me/')
  queryClient.invalidateQueries({ queryKey: ['profile-avatar'] })
  updateUser(res.data)
}
export default TrainerProfileEditPage;
