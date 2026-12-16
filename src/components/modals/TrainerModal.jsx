import React from "react";
import Modal from "../ui/Modal";
import Avatar from "../ui/Avatar";
import { Detail } from "./UserModal";
import Button from "../ui/Button";
import { formatMoney, monthFormattedDate } from "../../pages/help/helper";
import Badge from "../ui/Badge";

const TrainerModal = ({ trainer, onClose }) => {
  console.log(trainer, "Trainer ko data");
  if (!trainer) return null;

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
        <Detail label="Commission">{trainer.commission_percentage == null ? "_" : trainer.commission_percentage}</Detail>
        <Detail label="Joined">{monthFormattedDate(trainer.created_at)}</Detail>
        <Detail label="Trainer profile">
            {formatMoney(trainer.pending_payout)}
        </Detail>
      </div>
      <div className="mt-4">
        <p className="text-[11px] font-semibold tracking-wider text-gray-400 uppercase">
          User ID
        </p>
        <p className="mt-1 font-mono text-[11px] break-all text-gray-500">
          {trainer.id}
        </p>
      </div>
      <div className="mt-5 flex justify-end">
        <Button btnType="secondary" onClick={onClose}>
          Close
        </Button>
      </div>
    </Modal>
  );
};

export default TrainerModal;
