import React, { useState } from "react";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { MdLockOutline } from "react-icons/md";
import { IoCloudUploadOutline } from "react-icons/io5";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import { DateFormat } from "../learner/MyOrdersPage";
import { Link } from "react-router-dom";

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

  const [inputData, setInputData] = useState({
    name: trainerMe.user.name,
    username: trainerMe.user.username,
    experience: trainerMe.experience,
    phone: trainerMe.user.phone_number,
    expertise: trainerMe.expertise,
    bio: trainerMe.bio,
    website: trainerMe.social_links.website,
    linkedin: trainerMe.social_links.linkedin,
    github: trainerMe.social_links.github,
    youtube: trainerMe.social_links.youtube,
  });
  const handleChange = (e) => {
    setInputData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <>
      <DashboardSectionHeader
        title="Trainer Profile"
        subtitle="Edit what learners see on your public page."
        className="mb-4"
      />
      <div className="flex gap-6">
        <form action="" className="w-full">
          <div className="flex flex-col gap-4">
            <div className="w-full flex flex-col justify-center gap-3 card">
              <h1 className="font-bold text-lg">Public profile</h1>
              <div className="flex items-center gap-2 ">
                <div className="h-20 w-20 text-2xl">
                  {trainerMe.user.avatar ? (
                    <img
                      src={"avatar"}
                      alt="photo"
                      className="w-20 h-20 rounded-full"
                    />
                  ) : (
                    <div className="h-16 w-16">
                      <Avatar name={inputData.name} />
                    </div>
                  )}
                </div>
                <div className="flex gap-2.5">
                  <div className="flex flex-col items-center gap-1">
                    <Button btnType="secondary">
                      <IoCloudUploadOutline size={18} /> Change photo
                    </Button>
                    <p className="text-gray-400 text-[12px]">
                      JPG or PNG, up to 2 MB.
                    </p>
                  </div>
                  <Button btnType="secondary">Remove</Button>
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
                    value={inputData.name}
                  />
                  <Input
                    onChange={handleChange}
                    id="username"
                    name="username"
                    label={"Username"}
                    placeholder="Willson@hero"
                    value={inputData.username}
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      onChange={handleChange}
                      id="phone"
                      name="phone"
                      label={"Phone"}
                      placeholder="+977 98XXXXXXX"
                      value={inputData.phone}
                    />
                    <Input
                      onChange={handleChange}
                      id="experience"
                      name="experience"
                      label={"Experience(years)"}
                      placeholder="8"
                      value={inputData.experience}
                    />
                  </div>
                  <div className="">
                    <Input
                      onChange={handleChange}
                      id="expertise"
                      name="expertise"
                      label={"Expertise"}
                      placeholder="React,Next.js,Javascript"
                      value={inputData.expertise}
                    />
                  </div>
                  <div>
                    <Input
                      onChange={handleChange}
                      id="bio"
                      name="bio"
                      label={"Bio"}
                      placeholder="Computer science student learning web development."
                      value={inputData.bio}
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
                    value={inputData.website}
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
                    value={inputData.linkedin}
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
                    value={inputData.github}
                  />
                </div>
                <div>
                  <Input
                    onChange={handleChange}
                    type="text"
                    id={"youtube"}
                    name="youtube"
                    label={"Youtube"}
                    className="border-2"
                    placeholder="Add link"
                    value={inputData.youtube}
                  />
                </div>
              </div>
            </div>
            <div>
              <Button btnType="primary">Save changes</Button>
            </div>
          </div>
        </form>
        <div className="h-fit flex flex-col gap-4 w-[28rem]">
          <div className=" card flex flex-col gap-2 w-full">
            <h1 className="font-bold text-md">Trainer status</h1>
            <div className="flex items-center gap-2">
              <Badge badgeType="published">{trainerMe.review.status}</Badge>
              <p className="text-[14px] text-gray-400">
                since {DateFormat(trainerMe.review.reviewed_at)}
              </p>
            </div>
          </div>
          <div className=" card flex flex-col gap-2  w-full">
            <h1 className="font-bold text-md">See your public page</h1>
            <p className="text-[12px] font-semibold text-gray-600">
              This is how learners see you.
            </p>
            <Link to={`/trainers/${trainerMe.user.username}`}>
              <Button>View your profile</Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default TrainerProfileEditPage;
