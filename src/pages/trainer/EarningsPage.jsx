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
import { useQueries } from "@tanstack/react-query";
import api from "../../api/api";
import { trainerOverview, trainerPayouts, trainerTransactions } from "../../lib/mutationQueries/trainer";
import Loader from "../../components/ui/Loader";

const EarningsPage = () => {
  const T_Badge = {
    TRAINER_EARNING: { label: "Earning", badge: "published" },
    PLATFORM_COMMISSION: { label: "Commission", badge: "draft" },
    TRAINER_PAYOUT: { label: "Payout", badge: "review" },
    REFUND: { label: "Refund", badge: "rejected" },
  };

  const [{ data: trainerEarning },{data:transactionsData,isPending},{data:payoutsData}] = useQueries({
    queries: [trainerOverview(),trainerTransactions(),trainerPayouts()]
  });

  const cards = [
    {
      label: "Available balance",
      value: formatMoney(trainerEarning?.earnings?.available_balance),
      icon: LuDollarSign,
    },
    {
      label: "Total earned",
      value: formatMoney(trainerEarning?.earnings?.total_lifetime_earnings),
      icon: HiOutlineTrendingUp,
    },
    { label: "Paid out", value: formatMoney(trainerEarning?.earnings?.withdrawn_amount), icon: MdDone },
    { label: "This month", value:formatMoney(trainerEarning?.earnings?.earnings_this_month), icon: LuTag },
  ];

  if(isPending) return <Loader fullPage={true} />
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
          <div className="px-5">
            <span className="font-bold text-[16px]">Transactions</span>
          </div>

          <div className="w-full text-[12px] overflow-y-scroll lg:overflow-hidden lg:text-[14px] hide-scrollbar">
            {
              (!transactionsData?.results.length === 0)?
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
                {transactionsData?.results?.map((transaction) => {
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
            </table> :
            <div className="flex justify-center items-center pt-10 text-xl text-gray-400">
              No transactions yet.
            </div>
            }
            
          </div>
        </div>

        <div className="card h-[13rem]">
           <span className="font-bold text-[16px]">Payout History</span>
          {
            (!payoutsData?.results.length === 0) ?
             <div>
            {payoutsData?.results?.map((payout) => {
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
                    {formatMoney(payout.amount)}{" "}
                    <Badge badgeType="published">paid</Badge>
                  </div>
                </div>
              );
            })}
          </div> :
          <div className="flex justify-center items-center text-gray-400 pt-10">
            No payouts yet.
          </div>

          }
          
         
        </div>
      </div>
    </>
  );
};

export default EarningsPage;
