import React from "react";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import StatsCard from "../../components/ui/StatsCard";
import { LuDollarSign } from "react-icons/lu";
import { HiOutlineTrendingUp } from "react-icons/hi";
import { MdDone } from "react-icons/md";
import { LuTag } from "react-icons/lu";
import { formatMoney, formattedDate, monthFormattedDate } from "../help/helper";
import Badge from "../../components/ui/Badge";
import { tr } from "date-fns/locale";

const EarningsPage = () => {
  const cards = [
    { label: "Available balance", value: formatMoney("34600"), icon: LuDollarSign },
    { label: "Total earned", value: formatMoney("184500"), icon: HiOutlineTrendingUp },
    { label: "Paid out", value:formatMoney("149900"), icon: MdDone },
    { label: "This month", value: "15%", icon: LuTag },
  ];
  const payouts = {
    count: 3,
    next: null,
    previous: null,
    results: [
      {
        id: "p1",
        amount: "28000.00",
        reference_id: "PAY-101",
        remarks: "December payout via eSewa",
        receipt: "",
        trainer_name: "Sita Gurung",
        trainer_email: "sita@example.com",
        created_at: "2026-12-01T09:00:00Z",
      },
      {
        id: "p2",
        amount: "21500.00",
        reference_id: "PAY-087",
        remarks: "November payout, Nabil Bank",
        receipt: "",
        trainer_name: "Sita Gurung",
        trainer_email: "sita@example.com",
        created_at: "2026-11-01T09:00:00Z",
      },
      {
        id: "p3",
        amount: "17200.00",
        reference_id: "PAY-064",
        remarks: "October payout via eSewa",
        receipt: "",
        trainer_name: "Sita Gurung",
        trainer_email: "sita@example.com",
        created_at: "2026-10-01T09:00:00Z",
      },
    ],
  };
  const transactions = {
    count: 48,
    next: "https://lms.lunar.sanamtamang.com.np/api/trainer/transactions/?page=2",
    previous: null,
    results: [
      {
        id: "t1",
        amount: "4249.00",
        transaction_type: "TRAINER_EARNING",
        reference_id: "ORD-1042",
        description: "Aarav Sharma enrolled in React & Next.js Bootcamp",
        created_at: "2026-12-05T10:15:00Z",
      },
      {
        id: "t2",
        amount: "-750.00",
        transaction_type: "PLATFORM_COMMISSION",
        reference_id: "ORD-1042",
        description: "Platform commission (15%)",
        created_at: "2026-12-05T10:15:00Z",
      },
      {
        id: "t3",
        amount: "-28000.00",
        transaction_type: "TRAINER_PAYOUT",
        reference_id: "PAY-101",
        description: "Payout to eSewa",
        created_at: "2026-12-01T09:00:00Z",
      },
      {
        id: "t4",
        amount: "1000",
        transaction_type: "TRAINER_EARNING",
        reference_id: "ORD-1031",
        description: "Pooja Khadka enrolled in UI/UX Design Fundamentals",
        created_at: "2026-11-28T14:40:00Z",
      },
      {
        id: "t5",
        amount: "-2974.00",
        transaction_type: "REFUND",
        reference_id: "ORD-1019",
        description: "Refund for cancelled order",
        created_at: "2026-11-20T11:05:00Z",
      },
    ],
  };
  const T_Badge = {
    TRAINER_EARNING: { label: "Earning", badge: "published" },
    PLATFORM_COMMISSION: { label: "Commission", badge: "draft" },
    TRAINER_PAYOUT: { label: "Payout", badge: "review" },
    REFUND: { label: "Refund", badge: "rejected" },
  };
  return (
    <>
      <DashboardSectionHeader
        title="Earnings & Payouts"
        subtitle="Payouts are processed monthly by the admin team."
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-4">
        {cards.map(({ id, label, value, icon }) => (
          <StatsCard key={id} label={label} value={value} icon={icon} />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-3 gap-x-2 ">
        <div className="col-span-2 card">
          <div className="flex justify-between">
            <span className="font-bold text-[16px]">Transactions</span>
            <div className="px-1.5 py-1.5 border bg-white rounded-2xl font-bold border-gray-300 text-[12px]">
              <label htmlFor="sortValue">Sort:</label>
              <select
                name="sortValue"
                id="sortValue"
                className=" outline-none px-0.5"
              >
                <option value=""></option>
                <option value="best">best</option>
                <option value="better">better</option>
                <option value="better">good</option>
              </select>
            </div>
          </div>

          <div className="w-full text-[12px] overflow-y-scroll lg:overflow-hidden lg:text-[14px] hide-scrollbar">
            <table className="card overflow-hidden w-full text-left">
              <thead className="border-b border-gray-200">
                <tr className="text-[14px] uppercase tracking-wider  text-gray-500">
                  <th className=" py-4.5 px-5 font-semibold">DATE</th>
                  <th className=" py-4.5 px-5 font-semibold">DESCRIPTION</th>
                  <th className=" py-4.5 px-5 font-semibold">TYPE</th>
                  <th className=" py-4.5 px-5 font-semibold">AMOUNT</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {transactions.results.map((transaction) => {
                  const isPositive = Number(transaction.amount) > 0;
                  return (
                    <tr
                      key={transaction.id}
                      className="border-b border-b-gray-300"
                    >
                      <td className=" py-4.5 px-5  text-gray-500">
                        {monthFormattedDate(transaction.created_at)}
                      </td>
                      <td className=" py-4.5 px-5 font-semibold">
                        {transaction.description}
                      </td>
                      <td>
                        <Badge
                          badgeType={
                            T_Badge[transaction.transaction_type]?.badge
                          }
                        >
                          {T_Badge[transaction.transaction_type]?.label}
                        </Badge>
                      </td>
                      <td
                        className={`py-4.5 px-5  text-gray-500 ${isPositive ? "text-green-500" : "text-red-500"}`}
                      >
                        {transaction.amount}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card h-[13rem]">
          <span className="font-bold text-[16px]">Payout History</span>
          {payouts.results.map((payout) => {
            return (
              <div
                key={payout.id}
                className="border-b border-b-gray-300 flex items-center justify-between"
              >
                <div className=" py-3 font-semibold text-gray-600 flex gap-1">
                  {monthFormattedDate(payout.created_at)} .
                  <span>
                    {payout.remarks.match(/eSewa|Nabil Bank/i)?.[0] || "N/A"}
                  </span>
                </div>
                <div className="font-bold flex gap-2">
                  {formatMoney(payout.amount)} <Badge badgeType="published">paid</Badge>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default EarningsPage;
