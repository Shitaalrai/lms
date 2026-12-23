import React, { useState } from "react";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import { SlCamrecorder } from "react-icons/sl";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";
import { FiPlus } from "react-icons/fi";
import { format, parseISO } from "date-fns";
import { useQuery } from "@tanstack/react-query";
import api from "../../api/api";
import EditClassModal from "../../components/modals/EditClassModal";

export const formatDateTime = (date) =>
  format(parseISO(date), "MMM d, yyyy '·' h:mm a");

const TrainerClassesPage = ({ courseId }) => {
  const statusBadge = {
    scheduled: "review",
    cancelled: "rejected",
  };
  const [classModal, setClassModal] = useState(null);

  const { data: onlineClasses = [], isPending } = useQuery({
    queryKey: ["course-online-classes", courseId],
    queryFn: async () => {
      const res = await api.get(`/api/courses/${courseId}/online-classes/`);
      return res.data;
    },
    enabled: Boolean(courseId),
  });

  return (
    <>
      <DashboardSectionHeader
        title="Online Classes"
        subtitle="Schedule and track your live sessions."
        action={
          <Button btnType="primary" onClick={() => setClassModal({})}>
            <FiPlus /> Add class
          </Button>
        }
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
            <tbody className="bg-white">
              {!courseId ? (
                <tr>
                  <td colSpan={5} className="py-8 px-5 text-center text-gray-400">
                    Open a course to manage its online classes.
                  </td>
                </tr>
              ) : isPending ? (
                <tr>
                  <td colSpan={5} className="py-4">
                    <Loader label="" />
                  </td>
                </tr>
              ) : onlineClasses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 px-5 text-center text-gray-400">
                    No online classes scheduled yet.
                  </td>
                </tr>
              ) : (
                onlineClasses.map((info) => (
                  <tr key={info.id}>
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
                    <td className=" py-4.5 px-5  text-gray-500 whitespace-nowrap">
                      {formatDateTime(info.start_at)}
                    </td>
                    <td className=" py-4.5 px-5 capitalize font-semibold text-nowrap">
                      {info.platform?.replace("_", " ")}
                    </td>
                    <td className=" py-4.5 px-5 capitalize  text-gray-500">
                      <Badge badgeType={statusBadge[info.status] ?? "pending"}>
                        {info.status}
                      </Badge>
                    </td>
                    <td className="py-4.5 px-5 font-semibold">
                      <div className="flex justify-center items-center gap-2">
                        <Button
                          btnType="secondary"
                          onClick={() => setClassModal(info)}
                        >
                          Edit
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {classModal && (
          <EditClassModal
            onlineClass={classModal}
            onClose={() => setClassModal(null)}
          />
        )}
      </div>
    </>
  );
};

export default TrainerClassesPage;
