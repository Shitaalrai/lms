import React, { useState } from "react";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { formatNum, monthFormattedDate } from "../help/helper";
import { FiSearch } from "react-icons/fi";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { adminTrainersQuery } from "../../lib/mutationQueries/Admin";
import Loader from "../../components/ui/Loader";
import TrainerModal from "../../components/modals/TrainerModal";
import { confirmModal } from "../../components/helpers/confirmModal";
import { prompt } from "react-confirm-alert";
import api from "../../api/api";
import toast from "react-hot-toast";

const reviewStatusStyles = {
  approved: { label: "Approved", badge: "published" },
  pending: { label: "Pending", badge: "pending" },
  in_review: { label: "In review", badge: "review" },
  rejected: { label: "Rejected", badge: "rejected" },
};

const AdminTrainersPage = () => {
  const [search, setSearch] = useState("");
  const { data, isPending } = useQuery(adminTrainersQuery());
  const [selectedTrainer, setSelectedTrainer] = useState(null);

  const adminTrainers = data?.results ?? [];
  const queryClient = useQueryClient();
  const toggleSuspend = useMutation({
    mutationFn: ({ id, is_suspended }) => {
      const apiUrl = is_suspended
        ? `/api/admin/trainers/profiles/${id}/unsuspend/`
        : `/api/admin/trainers/profiles/${id}/suspend/`;

      return api.post(apiUrl, { reason: "idk" });
    },
    onSuccess: (data, variables) => {
      toast.success(variables.is_suspended ? "Unsuspended" : "Suspended");
      queryClient.invalidateQueries({ queryKey: ["admin-trainers"] });
    },
  });
  const setCommission = useMutation({
    mutationFn: ({ id, commission_percentage }) =>
      api.patch(`/api/admin/trainers/profiles/${id}/commission/`, {
        id,
        commission_percentage,
      }),
    onSuccess: () => {
      toast.success("Commission updated.");
      queryClient.invalidateQueries({ queryKey: ["admin-trainers"] });
    },
    onError: () => toast.error("Failed to update commission."),
  });
  if (isPending) {
    return <Loader label="" fullPage={true} />;
  }
  const filteredTrainers = adminTrainers.filter((trainer) => {
    const term = search.trim().toLowerCase();
    return !term || trainer.user.name.toLowerCase().includes(term);
  });

  const askSetCommission = async (trainer) => {
    const value = await prompt({
      title: "Set trainer commission",
      defaultValue: String(trainer.commission_percentage ?? 0),
      validate: (v) => (v.trim() ? null : "Give a commission rate"),
    });

    if (value === null) return;

    setCommission.mutate({
      id: trainer.id,
      commission_percentage: value.trim(),
    });
  };

  const askToggleSuspend = (trainer) => {
    const unsuspend = trainer.is_suspended;
    const ask = unsuspend ? confirmModal.positive : confirmModal.negative;

    ask(
      `${unsuspend ? "Unsuspend" : "Suspend"} trainer?`,
      `${trainer.user.name} will ${
        unsuspend
          ? "regain access to their trainer account"
          : "lose access to their trainer account"
      }.`,
      () =>
        toggleSuspend.mutate({
          id: trainer.id,
          is_suspended: unsuspend,
        }),
    );
  };

  return (
    <>
      <DashboardSectionHeader
        title="Trainers"
        subtitle="Review applications, set commissions, suspend accounts."
      />

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="w-full min-w-0 sm:w-[360px]">
          <Input
            id="trainer-search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name..."
            icon={<FiSearch size={18} />}
            iconPlacement="left"
          />
        </div>
      </div>

      <div className="card mt-6 overflow-hidden p-0">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="border-b border-slate-200 bg-white">
              <tr className="text-[11px] tracking-wider text-gray-400 uppercase">
                <th className="px-5 py-4 font-semibold">Trainer</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Commission</th>
                <th className="px-5 py-4 font-semibold">Pending payout</th>
                <th className="px-5 py-4 font-semibold">Joined</th>
                <th className="px-5 py-4" />
              </tr>
            </thead>

            <tbody className="bg-white">
              {filteredTrainers.map((trainer) => {
                const review = reviewStatusStyles[trainer.review_status] ?? {
                  label: trainer.review_status,
                  badge: "draft",
                };
                const canManage = ![
                  "pending",
                  "in_review",
                  "rejected",
                ].includes(trainer.review_status);
                return (
                  <tr
                    key={trainer.id}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50/60"
                  >
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="size-9 shrink-0">
                          <Avatar name={trainer.user.name} />
                        </div>
                        <div className="leading-tight">
                          <p className="text-[14px] font-semibold text-slate-900">
                            {trainer.user.name}
                          </p>
                          <p className="text-[12px] text-gray-400">
                            {trainer.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Badge badgeType={review.badge}>{review.label}</Badge>
                        {trainer.is_suspended && (
                          <Badge badgeType="rejected">Suspended</Badge>
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-[13px] whitespace-nowrap text-gray-600">
                      {trainer.commission_percentage === null
                        ? "Default"
                        : `${Number(trainer.commission_percentage)}%`}
                    </td>

                    <td className="px-5 py-4 text-[13px] whitespace-nowrap text-gray-600">
                      Rs. {formatNum(Number(trainer.pending_payout))}
                    </td>

                    <td className="px-5 py-4 text-[13px] whitespace-nowrap text-gray-500">
                      {monthFormattedDate(trainer.created_at)}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          onClick={() => setSelectedTrainer(trainer)}
                          btnType="secondary"
                          className="h-8 px-3 text-[12px]"
                        >
                          View
                        </Button>
                        {canManage && (
                          <>
                            <Button
                              onClick={() => askSetCommission(trainer)}
                              isLoading={setCommission.isPending}
                              btnType="secondary"
                              className="h-8 px-3 text-[12px]"
                            >
                              Commission
                            </Button>
                            <Button
                              onClick={() => askToggleSuspend(trainer)}
                              isLoading={toggleSuspend.isPending && toggleSuspend.variables?.id == trainer.id}
                              btnType={
                                trainer.is_suspended ? "primary" : "reject"
                              }
                              className="h-8 px-3 text-[12px] w-30"
                            >
                              {trainer.is_suspended ? "Unsuspend" : "Suspend"}
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredTrainers.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-[13px] text-gray-500"
                  >
                    No trainers match these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {selectedTrainer && (
        <TrainerModal
          trainer={selectedTrainer}
          onClose={() => setSelectedTrainer(null)}
        />
      )}
    </>
  );
};

export default AdminTrainersPage;
