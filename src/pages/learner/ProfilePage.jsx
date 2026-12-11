import React from "react";
import Avatar from "../../components/ui/Avatar";
import Button from "../../components/ui/Button";
import { IoCloudUploadOutline, IoLocationOutline } from "react-icons/io5";
import { FiPhone, FiUser } from "react-icons/fi";
import Input from "../../components/ui/Input";
import { MdLockOutline } from "react-icons/md";

const ProfilePage = () => {
  const user = [
    {
      id: "a1b2c3d4-3333-4222-8333-123456789003",
      username: "alex_smith",
      name: "Alex Smith",
      email: "alex.smith@example.com",
      phone_number: "+977-9801234567",
      roles: ["student", "trainer"],
      has_trainer_profile: true,
      avatar: "https://i.pravatar.cc/150?img=11",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-[22px] font-bold tracking-wide">
          Profile & Settings
        </h2>
        <p className="text-[14px] text-gray-500">
          Manage your account details.
        </p>
      </div>

      <div className=" flex flex-col md:flex-row gap-6">
        <div>
          {user.map((info) => {
            return (
              <div className="card flex flex-col items-center justify-center gap-2 w-[24rem] ">
                <div className="h-20 w-20 text-2xl">
                  {/* <Avatar name={info.name} /> */}
                  <img
                    src={info.avatar}
                    alt="photo"
                    className="w-20 h-20 rounded-full"
                  />
                </div>
                <div className="flex flex-col justify-center items-center">
                  <p className="font-bold text-2xl truncate max-w-[10ch]">
                    {info.name}
                  </p>
                  <p className="text-[14px] text-gray-400">{info.username}</p>
                </div>
                <div>
                  <Button btnType="secondary">
                    <IoCloudUploadOutline size={20} /> Change photo
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex flex-col gap-4 w-full">
          <div className="w-full flex flex-col justify-center gap-3 card">
            <h1 className="font-bold text-2xl">Personal information</h1>
            <form>
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    id="firstname"
                    name="firstname"
                    label={"First name"}
                    placeholder="John"
                  />
                  <Input
                    id="lastname"
                    name="lastname"
                    label={"Last name"}
                    placeholder="Willson"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      id="username"
                      name="username"
                      label={"Username"}
                      placeholder="Willson@hero"
                    />
                    <Input
                      id="phone"
                      name="phone"
                      label={"Phone"}
                      placeholder="+977 98XXXXXXX"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      id="email"
                      name="email"
                      label={"Email"}
                      placeholder="John@example.com"
                    />
                    <Input
                      id="location"
                      name="location"
                      label={"Location"}
                      placeholder="Biratnagar, Koshi"
                    />
                  </div>
                  <div>
                    <Input
                      id="bio"
                      name="bio"
                      label={"Bio"}
                      placeholder="Computer science student learning web development."
                    />
                  </div>
                </div>
              </div>
            </form>
            <div>
              <Button btnType="primary">Save changes</Button>
            </div>
          </div>
          <div className="card flex flex-col gap-2.5 mb-6 ">
            <h2 className="text-[20px] font-bold tracking-wide">
              Change password
            </h2>
            <div className="grid grid-cols-3 gap-2.5">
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
    </div>
  );
};

export default ProfilePage;
