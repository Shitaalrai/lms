/*
import React, { useContext, useState } from "react";
import Section from "../../components/ui/Section";
import Badge from "../../components/ui/Badge";
import { FiDollarSign, FiUsers, FiX } from "react-icons/fi";
import { BsPlayBtn } from "react-icons/bs";
import { MdOutlineShield } from "react-icons/md";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { FaArrowRightLong } from "react-icons/fa6";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import api from "../../api/api";
import { AuthContext } from "../../context/AuthContext";

const BecomeTrainerPage = () => {
  const { user } = useContext(AuthContext);
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const list = [
    {
      Icon: FiDollarSign,
      title: "Get paid directly",
      description: "Receive payouts to eSewa, Khalti or your bank",
    },
    {
      Icon: FiUsers,
      title: "Reach thousands of learners",
      description: "Your courses appear in search and trending topics.",
    },
    {
      Icon: BsPlayBtn,
      title: "Connect your Youtube channel",
      description: "Import videos and map them to categories.",
    },
    {
      Icon: MdOutlineShield,
      title: "Keep control",
      description: "Set your own price. Admin commission is shown upfront.",
    },
  ];

  const formInit = {
    phone_number: user?.phone_number ?? "",
    bio: "",
    expertise: "",
    experience_years: 0,
    social_links: {
      github: "",
      linkedin: "",
      website: "",
      youtube: "",
      facebook: "",
      instagram: "",
      x: "",
    },
  };

  const [formData, setFormData] = useState(formInit);

  const handleSubmit = useMutation({
    mutationFn: async (data) => {
      const social_links = Object.fromEntries(
        Object.entries(data.social_links).filter(([, v]) => v.trim()),
      );
      const applyData = {
        username: user?.username,
        name: user?.name,
        phone_number: data.phone_number || user?.phone_number || "",
        bio: data.bio,
        expertise: tags.join(),
        experience_years: Number(data.experience_years) || 0,
      social_links: social_links,
      avatar: user?.avatar || "",
      };

      const res = await api.post("/api/trainer/apply/", applyData);
      return res.data;
    },
    onSuccess: () => {
      toast.success("Your request have been sent.");
    },
    onError: () => {
      toast.error("Something went wrong.");
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      if (name in prev.social_links) {
        return {
          ...prev,
          social_links: { ...prev.social_links, [name]: value },
        };
      }

      return { ...prev, [name]: value };
    });
  };

  const addTag = (tagText) => {
    const t = tagText.trim().replace(/^#/, "").toLowerCase();
    if (!t || tags.includes(t) || tags.length >= 3) return;
    setTags([...tags, t]);
    setTagInput("");
  };
  const removeTag = (t) => {
    setTags(tags.filter((x) => x !== t));
  };
  const handleEnter = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(tagInput);
    }
  };
  return (
    <Section className="flex flex-col md:flex-row md:items-start md:justify-center gap-8">
      <div className="flex flex-col gap-4 w-full md:w-[100rem]">
        <div>
          <Badge className="text-purple-600! bg-purple-100!">
            Teach on Lunar
          </Badge>
        </div>
        <div>
          <h1 className="text-4xl font-bold">
            Turn your knowledge into income.
          </h1>
        </div>
        <div>
          <p className="text-gray-400 text-[14px] w-[25rem]">
            Apply to become a trainer. Our team reviews applications within 2
            working days.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          {list.map(({ title, Icon, description }) => {
            return (
              <div key={title} className="flex items-center gap-4">
                <span>
                  <Icon
                    size={35}
                    color="purple"
                    className="p-2 bg-purple-200 rounded-lg"
                  />
                </span>
                <div>
                  <h1 className="text-lg font-semibold">{title}</h1>
                  <p className="text-gray-400 text-[14px]">{description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className=" flex flex-col gap-4 card w-full">
        <div>
          <h1 className="text-2xl font-bold">Trainer application</h1>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();

            if (!user) {
              toast.error("Please log in to apply.");
              return;
            }

            handleSubmit.mutate(formData);
          }}
          className="cursor-pointer"
        >
          <div className="flex flex-col gap-4">
            <label
              htmlFor="bio"
              className="mb-1.5 block text-[13px] font-semibold text-slate-900"
            >
              {" "}
              Short bio
            </label>
            <textarea
              onChange={handleChange}
              name="bio"
              id="bio"
              className="rounded-[10px] border border-slate-200 p-2 bg-white w-full outline-none text-sm text-slate-900 transition-[border-color,box-shadow] placeholder:text-slate-500 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60 focus:shadow-[0_0_12px_rgba(148,163,184,0.35)]"
              placeholder="Tell learners about your experience..."
            ></textarea>
            <div className="grid grid-cols-2 gap-4">
              <Input
                name="experience_years"
                id="experience_years"
                onChange={handleChange}
                label="Year of experience"
                placeholder="8"
              />
              <Input
                name="phone_number"
                id="phone_number"
                onChange={handleChange}
                label="Phone"
                placeholder="+977 98XXXXXXX"
              />
            </div>
            <label
              htmlFor="expertise"
              className=" block text-[13px] font-semibold text-slate-900"
            >
              Expertise (upto 3)
            </label>
            <div
              className={`h-[42px] flex items-center overflow-hidden  w-full rounded-[10px] border border-slate-200 bg-white text-sm text-slate-900 outline-none transition-[border-color,box-shadow] placeholder:text-slate-500 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60 focus:shadow-[0_0_12px_rgba(148,163,184,0.35)] `}
            >
              {tags.map((t) => (
                <Badge
                  key={t}
                  badgeType="draft"
                  className="ml-1.5 text-primary-dark! font-bold!"
                >
                  #{t}
                  <button
                    type="button"
                    className="cursor-pointer"
                    onClick={() => removeTag(t)}
                  >
                    <FiX size={12} />
                  </button>
                </Badge>
              ))}
              <div className="w-full">
                <Input
                  value={tagInput}
                  name="expertise"
                  id="expertise"
                  onKeyDown={handleEnter}
                  onChange={(e) => setTagInput(e.target.value)}
                  disabled={tags.length >= 3}
                  placeholder={
                    tags.length >= 3
                      ? ""
                      : "Tags (comma separated): nextjs, react"
                  }
                  className="focus:shadow-none focus:ring-0! border-0"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="social_links"
                className="mb-1.5 block text-[13px] font-semibold text-slate-900"
              >
                Social_Links
              </label>
              <div className="grid grid-cols-2 gap-4">
                <Input
                  onChange={handleChange}
                  id="github"
                  name="github"
                  type="url"
                  label="Github"
                  placeholder="https://"
                />
                <Input
                  onChange={handleChange}
                  id="linkedin"
                  name="linkedin"
                  type="url"
                  label="LinkedIn"
                  placeholder="https://"
                />
                <Input
                  onChange={handleChange}
                  id="website"
                  name="website"
                  type="url"
                  label="Website"
                  placeholder="https://"
                />
                <Input
                  onChange={handleChange}
                  id="youtube"
                  name="youtube"
                  type="url"
                  label="Youtube"
                  placeholder="https://"
                />
                <Input
                  onChange={handleChange}
                  id="facebook"
                  name="facebook"
                  type="url"
                  label="Facebook"
                  placeholder="https://"
                />
                <Input
                  onChange={handleChange}
                  id="instagram"
                  name="instagram"
                  type="url"
                  label="Instagram"
                  placeholder="https://"
                />
                <Input
                  onChange={handleChange}
                  id="x"
                  name="x"
                  type="url"
                  label="X"
                  placeholder="https://"
                />
              </div>
            </div>
            <div className="flex justify-between items-center">
              <Button btnType="secondary">Back</Button>
              <Button
                type="submit"
                isLoading={handleSubmit.isPending}
                btnType="primary"
              >
                Submit <FaArrowRightLong />
              </Button>
            </div>
          </div>
        </form>
      </div>
    </Section>
  );
};

export default BecomeTrainerPage;
*/
