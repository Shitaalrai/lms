import React from "react";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import { formatMoney, formattedDate } from "../help/helper";
import { useQuery } from "@tanstack/react-query";
import api from "../../api/api";
import Loader from "../../components/ui/Loader";

export const DateFormat = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const MyOrdersPage = () => {


  const {data,isPending} = useQuery({
    queryKey: ["Learner_orders"],
    queryFn: async () => {
      const res = await api.get("/api/orders/me/?page_size=100");
      return res.data;
    },
  });
  

  const statusBadge = {
    PENDING_PAYMENT: "pending",
    COMPLETED: "published",
    CANCELLED: "rejected",
    EXPIRED: "draft",
  };
if(isPending) return <Loader fullPage={true} label=""/>
  return (
    <div className="flex flex-col gap-4">
      <DashboardSectionHeader
        title="My Orders"
        subtitle="Track your payments and enrollments."
      />

      {/* Table  */}
      <div className="w-full text-[12px] overflow-y-scroll lg:overflow-hidden lg:text-[14px] hide-scrollbar">
        <table className="card overflow-hidden w-full text-left">
          <thead className="border-b border-gray-200">
            <tr className="text-[14px] uppercase tracking-wider  text-gray-500">
              <th className=" py-4.5 px-5 font-semibold">ORDER</th>
              <th className=" py-4.5 px-5 font-semibold">COURSE</th>
              <th className=" py-4.5 px-5 font-semibold">AMOUNT</th>
              <th className=" py-4.5 px-5 font-semibold">STATUS</th>
              <th className=" py-4.5 px-5 font-semibold">DATE</th>
              <th className=" py-4.5 px-5 font-semibold"></th>
            </tr>
          </thead>
           {data?.results?.length === 0 ? (
              <tr><td colSpan={5} className="px-5 py-10 text-center text-[13px] text-gray-500"> No Orders found.</td></tr>
            ) : (
          <tbody className="bg-white">
            {data?.results?.map((order) => {
              return (
                <tr key={order.id}>
                  <td className=" py-4.5 px-5 font-semibold">
                   {order.order_number}
                  </td>
                  <td className=" py-4.5 px-5  text-gray-500">
                    {order.course.title}
                  </td>
                  <td className=" py-4.5 px-5 font-semibold">
                    {formatMoney(order.course.price_detail.amount)}
                  </td>
                  <td className=" py-4.5 px-5 ">
                    <Badge badgeType={statusBadge[order.status]}>
                      {order.status}
                    </Badge>
                  </td>
                  <td className=" py-4.5 px-5  text-gray-500">
                    {DateFormat(order.created_at)}
                  </td>
                  <td className="flex justify-center items-center  gap-2 py-4.5 px-5 font-semibold">
                    {order.status == "PENDING_PAYMENT" ? (
                      <Button btnType="primary">Upload proof</Button>
                    ) : (
                      <Button btnType="secondary">View</Button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>)}
        </table>
      </div>
    </div>
  );
};

export default MyOrdersPage;
