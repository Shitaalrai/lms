import React from "react";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import { FiCreditCard } from "react-icons/fi";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";

export const paymentMethods = [
  {
    id: "5f1c0a52-2b7e-4d3a-9a11-0a1b2c3d4e01",
    provider: "eSewa",
    account_name: "Sita Gurung",
    account_number: "9841234567",
    qr_image: "https://lms.lunar.sanamtamang.com.np/media/qr/esewa.png",
    note: "Main account",
    is_default: true,
    created_at: "2026-03-20T08:00:00Z",
    updated_at: "2026-11-02T10:30:00Z",
  },
  {
    id: "5f1c0a52-2b7e-4d3a-9a11-0a1b2c3d4e02",
    provider: "Nabil Bank",
    account_name: "Sita Gurung",
    account_number: "0123456789012",
    qr_image: null,
    note: "",
    is_default: false,
    created_at: "2026-05-11T09:15:00Z",
    updated_at: "2026-05-11T09:15:00Z",
  },
  {
    id: "5f1c0a52-2b7e-4d3a-9a11-0a1b2c3d4e03",
    provider: "Khalti",
    account_name: "Sita Gurung",
    account_number: "9841234567",
    qr_image: null,
    note: "Use only if eSewa fails",
    is_default: false,
    created_at: "2026-08-02T06:40:00Z",
    updated_at: "2026-08-02T06:40:00Z",
  },
];
const PayoutMethodsPage = () => {
  return (
    <>
      <DashboardSectionHeader
        title="Payout Methods"
        subtitle="Where admin sends your earnings."
      />
      <div className="grid grid-cols-3 mt-4">
        <div className="col-span-2 flex flex-col gap-3">
          {paymentMethods.map((paymentdata) => {
            return (
              <div className="card flex gap-2 justify-between">
                <div className="flex gap-2">
                  <div className="h-[3rem] w-[3rem] bg-violet-200 rounded-2xl flex justify-center items-center text-violet-600">
                    <FiCreditCard size={20} />
                  </div>
                  <div>
                    <div className="flex gap-1.5">
                      {paymentdata.provider}
                      <span>
                        <Badge badgeType="published">default</Badge>
                      </span>
                    </div>
                    <div>
                      {paymentdata.account_name} . {paymentdata.account_number}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex gap-2">
                    <Button btnType="secondary">Secondary</Button>
                    <Button btnType="reject">Reject</Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default PayoutMethodsPage;
