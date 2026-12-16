import React from "react";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import { SlCamrecorder } from "react-icons/sl";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { format, parseISO } from "date-fns";
import { useQuery } from "@tanstack/react-query";
import api from "../../api/api";

export const formatDateTime = (date) =>
  format(parseISO(date), "MMM d, yyyy '·' h:mm a");

const TrainerClassesPage = () => {
  const onlineClasses = [
    {
      id: "oc-001",
      title: "Live Q&A: Next.js routing",
      description:
        "Bring your routing questions. We will cover the app router and layouts.",
      platform: "google_meet",
      meeting_url: "https://meet.google.com/abc-defg-hij",
      start_at: "2026-12-12T13:15:00Z",
      end_at: "2026-12-12T14:15:00Z",
      status: "scheduled",
      created_at: "2026-12-05T08:00:00Z",
      updated_at: "2026-12-05T08:00:00Z",
    },
    {
      id: "oc-002",
      title: "Project review workshop",
      description: "Share your project and get feedback live.",
      platform: "zoom",
      meeting_url: "https://zoom.us/j/123456789",
      start_at: "2026-12-19T12:45:00Z",
      end_at: "2026-12-19T14:15:00Z",
      status: "scheduled",
      created_at: "2026-12-06T09:30:00Z",
      updated_at: "2026-12-06T09:30:00Z",
    },
    {
      id: "oc-003",
      title: "Intro to React (kick-off)",
      description: "",
      platform: "google_meet",
      meeting_url: "https://meet.google.com/xyz-uvwx-rst",
      start_at: "2026-11-28T13:15:00Z",
      end_at: "2026-11-28T14:15:00Z",
      status: "scheduled",
      created_at: "2026-11-20T07:10:00Z",
      updated_at: "2026-11-20T07:10:00Z",
    },
    {
      id: "oc-004",
      title: "Figma auto-layout deep dive",
      description: "Cancelled because the trainer is unavailable.",
      platform: "other",
      meeting_url: "https://teams.microsoft.com/l/meetup-join/abc",
      start_at: "2026-12-15T11:00:00Z",
      end_at: "2026-12-15T12:00:00Z",
      status: "cancelled",
      created_at: "2026-12-01T10:00:00Z",
      updated_at: "2026-12-07T06:00:00Z",
    },
  ];
  const statusBadge = {
    scheduled: "review",
    cancelled: "rejected",
  };
  // GET /api/courses/{course_id}/online-classes/
  return (
    <>
      <DashboardSectionHeader
        title="Online Classes"
        subtitle="Schedule and track your live sessions."
      />
      <div className="flex mt-6 flex-col md:flex-row gap-6">
        <div className="w-full text-[12px] overflow-y-scroll lg:overflow-hidden lg:text-[14px] hide-scrollbar">
          <table className="card overflow-hidden w-full text-left">
            <thead className="border-b border-gray-200">
              <tr className="text-[14px] uppercase tracking-wider  text-gray-500">
                <th className=" py-4.5 px-5 font-semibold">CLASS</th>
                <th className=" py-4.5 px-5 font-semibold">WHEN</th>
                <th className=" py-4.5 px-5 font-semibold">PLATFORM</th>
                <th className=" py-4.5 px-5 font-semibold">STATUS</th>
                <th className=" py-4.5 px-5 font-semibold"></th>
              </tr>
            </thead>
            {onlineClasses.map((info) => {
              return (
                <tbody className="bg-white">
                  <tr>
                    <td className="py-4.5 px-5 font-semibold">
                      <div>
                        <span className="flex items-center gap-2">
                          <div className="h-[34px] w-[34px] flex justify-center items-center rounded-lg bg-primary/10 text-primary">
                            <SlCamrecorder size={20} />
                          </div>

                          {info.title}
                        </span>
                      </div>
                    </td>
                    <td className=" py-4.5 px-5  text-gray-500">
                      {formatDateTime(info.created_at)}
                    </td>
                    <td className=" py-4.5 px-5 capitalize font-semibold text-nowrap">
                      {info.platform.replace("_", " ")}
                    </td>
                    <td className=" py-4.5 px-5 capitalize  text-gray-500">
                      <Badge badgeType={statusBadge[info.status]}>
                        {info.status}
                      </Badge>
                    </td>
                    <td className="flex justify-center items-center  gap-2 py-4.5 px-5 font-semibold">
                      <Button btnType="secondary">Edit</Button>
                    </td>
                  </tr>
                </tbody>
              );
            })}
          </table>
        </div>
        <div className="card flex flex-col gap-4 w-full md:w-[35rem]">
          <h2 className="text-[16px] font-bold tracking-wide">
            Schedule a class
          </h2>
          <form action="" className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Input
                type="text"
                id={"title"}
                name="title"
                label={"Title"}
                className="border-2"
                placeholder="Live Q&A session"
              />
              <Input
                type="text"
                id={"time"}
                name="time"
                label={"Time"}
                className="border-2"
                placeholder="Dec 26, 2026 7:00 PM"
              />
              <Input
                type="text"
                id={"link"}
                name="link"
                label={"Meeting link"}
                className="border-2"
                placeholder="https://meet.google.com/...."
              />
              <Input
                type="text"
                id={"course"}
                name="course"
                label={"Course"}
                className="border-2"
                placeholder="React & Node.js Bootcamp"
              />
            </div>
            <div className="w-full">
              <Button btnType="primary" className="w-full">
                Schedule class
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default TrainerClassesPage;
