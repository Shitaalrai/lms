import React from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'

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
    </>
  )
}

export default PayoutMethodsPage
