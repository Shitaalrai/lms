import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import Modal from "../ui/Modal";
import Avatar from "../ui/Avatar";
import { Detail } from "./UserModal";
import Button from "../ui/Button";
import Loader from "../ui/Loader";
import api from "../../api/api";
import { formatMoney, monthFormattedDate } from "../../pages/help/helper";
import Badge from "../ui/Badge";
import toast from "react-hot-toast";

const TrainerModal = ({ trainer, onClose }) => {
  const [showPaymentMethods, setShowPaymentMethods] = useState(false);
  const getPayment = useMutation({
    mutationFn: () => api.get(`/api/admin/trainers/profiles/${trainer.id}/payment-methods/`).then((res) => res.data),
    onError: () => {
      toast.error("Could not load payment methods.");
      setShowPaymentMethods(false);
    },
  });
  const paymentMethods = getPayment.data || [];

  if (!trainer) return null;

  const togglePaymentMethods = () => {
    if (showPaymentMethods) {
      setShowPaymentMethods(false);
      return;
    }

    setShowPaymentMethods(true);
    getPayment.mutate();
  };

  return (
    <Modal
      title="Trainer details"
      subtitle="Trainer information"
      onClose={onClose}
    >
      <div className="mt-5 flex items-center gap-3">
        <div className="size-12 shrink-0">
          <Avatar name={trainer.user.name} />
        </div>
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold text-slate-900">
            
          </p>
          <p className="truncate text-[13px] text-gray-500">{trainer.email}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge badgeType={"featured"}>Trainer</Badge>
        <Badge badgeType={trainer.is_suspended ? "rejected" : "published"}>
          {trainer.is_suspended ? "Suspended" : "Approved"}
        </Badge>
        <Badge badgeType={trainer.review_status == "approved" ? "published" : "pending"}>
          {trainer.review_status == "approved" ? "Verified" : "Pending"}
        </Badge>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 rounded-xl border border-slate-100 bg-slate-50/60 p-4">
        <Detail label="name">{trainer.user.name}</Detail>
        <Detail label="Commission">{trainer.commission_percentage == null ? "_" :trainer.commission_percentage+  "%"}</Detail>
        <Detail label="Joined">{monthFormattedDate(trainer.created_at)}</Detail>
        <Detail label="Trainer profile">
            {formatMoney(trainer.pending_payout)}
        </Detail>
      </div>
      <div className="mt-4">
        <p className="text-[11px] font-semibold tracking-wider text-gray-400 uppercase">
          Trainer ID
        </p>
        <p className="mt-1 font-mono text-[11px] break-all text-gray-500">
          {trainer.id}
        </p>
      </div>
      {showPaymentMethods && (
        <div className="mt-4 rounded-xl border border-slate-100 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-semibold tracking-wider text-gray-400 uppercase">
              Payment methods
            </p>
            {!getPayment.isPending && (
              <span className="text-[11px] font-semibold text-gray-400">
                {paymentMethods.length}
              </span>
            )}
          </div>

          {getPayment.isPending ? (
            <div className="py-6">
              <Loader label="Loading payment methods..." size="sm" />
            </div>
          ) : paymentMethods.length === 0 ? (
            <p className="mt-3 text-[13px] text-gray-500">
              No payment methods added.
            </p>
          ) : (
            <div className="mt-3 max-h-60 space-y-3 overflow-y-auto pr-1">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className="rounded-xl border border-slate-100 bg-slate-50/60 p-3"
                >
                  <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                    <p className="text-[13px] font-semibold text-slate-900">
                      {method.provider}
                    </p>
                    {method.is_default && (
                      <Badge
                        badgeType="published"
                        className="!h-4 !px-1.5 !text-[10px]"
                      >
                        Default
                      </Badge>
                    )}
                    <p className="text-[12px] text-gray-500">
                      {method.account_name}
                    </p>
                    <p className="font-mono text-[12px] break-all text-slate-700">
                      {method.account_number}
                    </p>
                    {method.qr_image && (
                      <a
                        href={method.qr_image}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[12px] font-semibold text-primary hover:underline"
                      >
                        View QR
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="mt-5 flex justify-end gap-2">
        <Button
          btnType="ghost"
          className="h-8 px-3 text-[12px]"
          isLoading={showPaymentMethods && getPayment.isPending}
          onClick={togglePaymentMethods}
        >
          {showPaymentMethods ? "Hide payment methods" : "Show payment methods"}
        </Button>
        <Button btnType="secondary" onClick={onClose}>
          Close
        </Button>
      </div>
    </Modal>
  );
};

export default TrainerModal;
