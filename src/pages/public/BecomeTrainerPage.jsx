import React from "react";
import Section from "../../components/ui/Section";
import Badge from "../../components/ui/Badge";
import { FiDollarSign, FiPlus, FiUsers } from "react-icons/fi";
import { BsPlayBtn } from "react-icons/bs";
import { MdOutlineShield } from "react-icons/md";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { FaArrowRightLong } from "react-icons/fa6";

const BecomeTrainerPage = () => {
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
              <div className="flex items-center gap-4">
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
        <div className="flex gap-2 cursor-pointer">
          <Badge badgeType="draft">1.Profile</Badge>
          <Badge badgeType="draft">2.Expertise</Badge>
          <Badge badgeType="draft">3.Payout</Badge>
        </div>
        <form action="" className="cursor-pointer">
          <div className="flex flex-col gap-4">
            <Input
              type="text"
              id=""
              label="Professional headline"
              placeholder="e.g. Senior Frontend Engineer"
            />
            <label
              htmlFor="text"
              className="mb-1.5 block text-[13px] font-semibold text-slate-900"
            >
              {" "}
              Short bio
            </label>
            <textarea
              className="rounded-[10px] border border-slate-200 p-2 bg-white w-full outline-none text-sm text-slate-900 transition-[border-color,box-shadow] placeholder:text-slate-500 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60 focus:shadow-[0_0_12px_rgba(148,163,184,0.35)]"
              placeholder="Tell learners about your experience..."
            ></textarea>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Year of experience" placeholder="8" />
              <Input label="Phone" placeholder="+977 98XXXXXXX" />
            </div>
            <div>
              <label
                htmlFor="text"
                className="mb-1.5 block text-[13px] font-semibold text-slate-900"
              >
                {" "}
                Area of expertise
              </label>
              <Badge badgeType="draft">
                <FiPlus />
                Add
              </Badge>
              {/* Tag here */}
            </div>
            <div>
              <Input
                type="url"
                label="Portfolio/LinkedIn"
                placeholder="https://"
              />
            </div>
            <div className="flex justify-between items-center">
              <Button btnType="secondary">Back</Button>
              <Button btnType="primary">
                Continue <FaArrowRightLong />
              </Button>
            </div>
          </div>
        </form>
      </div>
    </Section>
  );
};

export default BecomeTrainerPage;
