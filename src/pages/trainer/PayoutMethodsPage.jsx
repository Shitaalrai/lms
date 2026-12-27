import React, { useState } from "react";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import { FiCreditCard, FiUploadCloud } from "react-icons/fi";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../../api/api";
import Loader from "../../components/ui/Loader";
import { confirmModal } from "../../components/helpers/confirmModal";
import toast from "react-hot-toast";

// export const paymentMethods = [
//   {
//     id: "5f1c0a52-2b7e-4d3a-9a11-0a1b2c3d4e01",
//     provider: "eSewa",
//     account_name: "Sita Gurung",
//     account_number: "9841234567",
//     qr_image: "https://lms.lunar.sanamtamang.com.np/media/qr/esewa.png",
//     note: "Main account",
//     is_default: true,
//     created_at: "2026-03-20T08:00:00Z",
//     updated_at: "2026-11-02T10:30:00Z",
//   },
//   {
//     id: "5f1c0a52-2b7e-4d3a-9a11-0a1b2c3d4e02",
//     provider: "Nabil Bank",
//     account_name: "Sita Gurung",
//     account_number: "0123456789012",
//     qr_image: null,
//     note: "",
//     is_default: false,
//     created_at: "2026-05-11T09:15:00Z",
//     updated_at: "2026-05-11T09:15:00Z",
//   },
//   {
//     id: "5f1c0a52-2b7e-4d3a-9a11-0a1b2c3d4e03",
//     provider: "Khalti",
//     account_name: "Sita Gurung",
//     account_number: "9841234567",
//     qr_image: null,
//     note: "Use only if eSewa fails",
//     is_default: false,
//     created_at: "2026-08-02T06:40:00Z",
//     updated_at: "2026-08-02T06:40:00Z",
//   },
// ];
const PayoutMethodsPage = () => {
  const methodsKey = ['trainer-payment-methods']
  const showError = (error, message) => toast.error(error?.response?.data?.message ?? message)
  const { data, isPending } = useQuery({
    queryKey: methodsKey,
    queryFn: async () => {
      const res = await api.get("/api/trainer/payment-methods/");
      return res.data;
    },
  });

  const emptyPaymentMethod = {
    provider: '',
    account_name: '',
    account_number: '',
    note: '',
    qr_image: null,
  }
  const [formData, setFormData] = useState(emptyPaymentMethod);
  const [isEdit, setIsEdit] = useState(null)
  const queryClient = useQueryClient();
  const handlePayment = useMutation({
    mutationFn: async () => {
      const methodData = new FormData()
      methodData.append("provider", formData.provider)
      methodData.append('account_name', formData.account_name)
      methodData.append('account_number', formData.account_number)
      methodData.append('note', formData.note)
      if (formData.qr_image instanceof File ) methodData.append('qr_image', formData.qr_image)
      const url = "/api/trainer/payment-methods/"
      return isEdit ?
        api.patch(`${url}${isEdit}/`, methodData) :
        api.post(url, methodData)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: methodsKey });
      toast.success(isEdit ? "Payment method Updated." : "Payment method added.")
      setFormData(emptyPaymentMethod);
      setIsEdit(null)

    },
    onError: (error) => showError(error, 'Could not process payment method.'),
  });

  const deletePayouts = useMutation({
    mutationFn: async (id) => {
      const deleteApi = await api.delete(`/api/trainer/payment-methods/${id}/`);
      return deleteApi.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["trainer-payment-methods"],
      });
      toast.success("Payment method deleted")
    },

    onError: (error) => {
      console.log("Failed to delete payment method:", error);
    },
  });
  const makeDefault = useMutation({
    mutationFn: async ({ id, is_default }) => {
      const res = await api.patch(`/api/trainer/payment-methods/${id}/`, { is_default: true })
      return res.data
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["trainer-payment-methods"] });

      toast.success(`Payment was ${variables.is_default ? "removed from" : "made"} deafult`)
    },
    onError: (error) => showError(error, 'Could not delete payment method.'),
  })
  if (isPending) return <Loader fullPage={true} label="" />;

  const handleChange = (e) => {
    const { name, value, type, files } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'file' ? (files?.[0] ?? null) : value,
    }))
  };
  const confirmDelete = (pDetails) => {
    console.log(pDetails);
    const providerName = pDetails.provider
    const providerId = pDetails.id
    confirmModal.negative("Delete payment method?", `Are you sure you want to delete this "${providerName}" payout method`, () => {
      deletePayouts.mutate(providerId)
    })
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    handlePayment.mutate()

  }
  const startEdit = (method) => {
    const methodId = method.id
    setFormData({
      provider: method.provider,
      account_name: method.account_name,
      account_number: method.account_number,
      note: method.note,
      qr_image: method.qr_image,
    })
    setIsEdit(methodId)
  }
  return (
    <>
      <DashboardSectionHeader
        title="Payout Methods"
        subtitle="Where admin sends your earnings."
      />
      <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-3 mt-4 gap-x-4">
        <div className="lg:col-span-2 flex flex-col gap-3">
          {data.map((paymentdata) => {
            return (
              <div className="card flex flex-col md:flex-row gap-2 justify-between" key={paymentdata.id}>
                <div className="flex gap-3">
                  <div className="h-[3rem] w-[3rem] bg-violet-200 rounded-2xl flex justify-center items-center text-violet-600">
                    <FiCreditCard size={20} />
                  </div>
                  <div>
                    <div className="flex gap-1.5 font-bold">
                      {paymentdata.provider}
                      <span className="font-bold">
                        {paymentdata.is_default && (
                          <Badge badgeType="published">Default</Badge>
                        )}
                      </span>
                    </div>
                    <div className="text-gray-500 text-[12px]">
                      {paymentdata.account_name} . {paymentdata.account_number}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex gap-2 font-bold pl-[3.5rem] md:pl-0">
                    {!paymentdata.is_default && (
                      <Button btnType="secondary" onClick={() => makeDefault.mutate({ id: paymentdata.id, is_default: paymentdata.is_default })}>Make default</Button>
                    )}
                    <Button btnType="secondary" onClick={() => startEdit(paymentdata)}>Edit</Button>
                    <Button
                      isLoading={deletePayouts.isPending && paymentdata.id === deletePayouts.variables}
                      onClick={() => confirmDelete(paymentdata)}

                      btnType="reject"
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="card flex gap-1 flex-col">
          <span className="font-bold text-[16px]">Add payment Method</span>
          <form
            onSubmit={handleSubmit}
          >
            <div>
              <Input
                onChange={handleChange}
                label="Provider"
                name="provider"
                placeholder="eSewa"
                value={formData.provider}
              />
            </div>
            <div>
              <Input
                onChange={handleChange}
                label="Account name"
                name="account_name"
                placeholder="Sita Gurung"
                value={formData.account_name}
              />
            </div>
            <div>
              <Input
                onChange={handleChange}
                label="Account number / ID"
                name="account_number"
                placeholder="98XXXXXXXXXX"
                value={formData.account_number}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="qr_image" className="font-semibold">
                QR image (optional)
              </label>
              <label className="h-[8rem] w-ful border border-dashed border-gray-300 rounded-2xl flex flex-col justify-center items-center gap-2 hover:cursor-pointer">
                <input
                  onChange={handleChange}
                  type="file"
                  name="qr_image"
                  accept='image/*'
                  id="qr_image"
                  className="hidden"
                />
                <div className="flex gap-1 text-gray-500">
                  <FiUploadCloud size={24} />
                  <span>
                    {formData.qr_image?.name || (isEdit ? "Upload new QR code (optional)" : "Upload QR code")}
                  </span>
                </div>
              </label>
            </div>
            <div>
              <Input
                onChange={handleChange}
                label="Note"
                name="note"
                placeholder="optional"
                value={formData.note}
              />
            </div>
            <div className="mt-2">
              <Button
                btnType="primary"
                type="submit"
                isLoading={handlePayment.isPending}
                className="w-full"
              >
                {isEdit ? "Update method" : "Save method"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default PayoutMethodsPage;
