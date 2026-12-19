import React, { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Loader from '../../components/ui/Loader'
import { FiPlus, FiUploadCloud } from 'react-icons/fi'
import toast from 'react-hot-toast'
import api from '../../api/api'
import { confirmModal } from '../../components/helpers/confirmModal'
import { formatNum } from '../help/helper'
import {
  adminCourseCommissionQuery,
  adminSystemPaymentMethodsQuery,
} from '../../lib/mutationQueries/Admin'

const emptyPaymentMethod = {
  provider: '',
  account_name: '',
  account_number: '',
  note: '',
  qr_image: null,
}

const AdminPaymentSettingsPage = () => {
  const [commissionInput, setCommissionInput] = useState(null)
  const [showAddMethod, setShowAddMethod] = useState(false)
  const [editingMethod, setEditingMethod] = useState(null)
  const [paymentMethodForm, setPaymentMethodForm] = useState(emptyPaymentMethod)
  const queryClient = useQueryClient()
  const { data: commissionData, isPending: commissionPending } = useQuery(
    adminCourseCommissionQuery(),
  )
  const { data: paymentMethods = [], isPending: paymentMethodsPending } =
    useQuery(adminSystemPaymentMethodsQuery())

  const saveCommission = useMutation({
    mutationFn: (course_commission_percentage) =>
      api
        .patch('/api/admin/courses/commission/', { course_commission_percentage })
        .then((res) => res.data),
    onSuccess: (data) => {
      toast.success('Commission updated.')
      queryClient.invalidateQueries({ queryKey: ['admin-course-commission'] })
      setCommissionInput(data.course_commission_percentage)
    },
    onError: () => toast.error('Could not update commission.'),
  })

  const addPaymentMethod = useMutation({
    mutationFn: (p) => {
      const formData = new FormData()
      formData.append('provider', p.provider)
      formData.append('account_name', p.account_name)
      formData.append('account_number', p.account_number)
      formData.append('note', p.note)
      if (p.qr_image) formData.append('qr_image', p.qr_image)

      return api
        .post('/api/admin/system-payment-methods/', formData)
        .then((res) => res.data)
    },
    onSuccess: () => {
      toast.success('Payment method added.')
      queryClient.invalidateQueries({
        queryKey: ['admin-system-payment-methods'],
      })
      setPaymentMethodForm(emptyPaymentMethod)
      setEditingMethod(null)
      setShowAddMethod(false)
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.detail ?? 'Could not add payment method.',
      ),
  })

  const updatePaymentMethod = useMutation({
    mutationFn: ({ id, method }) => {
      const formData = new FormData()
      formData.append('provider', method.provider)
      formData.append('account_name', method.account_name)
      formData.append('account_number', method.account_number)
      formData.append('note', method.note)
      if (method.qr_image) formData.append('qr_image', method.qr_image)

      return api
        .patch(`/api/admin/system-payment-methods/${id}/`, formData)
        .then((res) => res.data)
    },
    onSuccess: () => {
      toast.success('Payment method updated.')
      queryClient.invalidateQueries({
        queryKey: ['admin-system-payment-methods'],
      })
      setPaymentMethodForm(emptyPaymentMethod)
      setEditingMethod(null)
      setShowAddMethod(false)
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.detail ?? 'Could not update payment method.',
      ),
  })

  const deletePaymentMethod = useMutation({
    mutationFn: (id) =>
      api
        .delete(`/api/admin/system-payment-methods/${id}/`)
        .then((res) => res.data),
    onSuccess: () => {
      toast.success('Payment method deleted.')
      return queryClient.invalidateQueries({
        queryKey: ['admin-system-payment-methods'],
      })
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.detail ?? 'Could not delete payment method.',
      ),
  })

  const setDefaultPaymentMethod = useMutation({
    mutationFn: (id) =>
      api
        .patch(`/api/admin/system-payment-methods/${id}/`, {
          is_default: true,
        })
        .then((res) => res.data),
    onSuccess: () => {
      toast.success('Default payment method updated.')
      return queryClient.invalidateQueries({
        queryKey: ['admin-system-payment-methods'],
      })
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.detail ?? 'Could not update payment method.',
      ),
  })

  if (commissionPending || paymentMethodsPending) {
    return <Loader fullPage={true} label='' />
  }

  const commission =
    commissionInput ?? commissionData.course_commission_percentage
  const saleAmount = 4999
  const platformAmount = Math.round(
    (saleAmount * (Number(commission) || 0)) / 100,
  )
  const trainerAmount = saleAmount - platformAmount

  const handleCommissionSubmit = (e) => {
    e.preventDefault()
    const value = commission.trim()

    if (!value) {
      toast.error('Enter a commission percentage.')
      return
    }

    saveCommission.mutate(value)
  }

  const handleMethodChange = (e) => {
    const { name, value, type, files } = e.target
    setPaymentMethodForm((prev) => ({
      ...prev,
      [name]: type === 'file' ? (files?.[0] ?? null) : value,
    }))
  }

  const handleMethodSubmit = (e) => {
    e.preventDefault()
    if (editingMethod) {
      updatePaymentMethod.mutate({
        id: editingMethod.id,
        method: paymentMethodForm,
      })
    } else {
      addPaymentMethod.mutate(paymentMethodForm)
    }
  }

  const openEditMethod = (method) => {
    setShowAddMethod(false)
    setEditingMethod(method)
    setPaymentMethodForm({
      provider: method.provider ?? '',
      account_name: method.account_name ?? '',
      account_number: method.account_number ?? '',
      note: method.note ?? '',
      qr_image: null,
    })
  }

  const closeMethodForm = () => {
    setShowAddMethod(false)
    setEditingMethod(null)
    setPaymentMethodForm(emptyPaymentMethod)
  }

  const handleDeletePaymentMethod = (method) => {
    confirmModal.negative(
      'Delete payment method?',
      `Are you sure you want to delete this "${method.provider}" payment method?`,
      () => deletePaymentMethod.mutate(method.id),
    )
  }

  const handleSetDefaultPaymentMethod = (method) => {
    confirmModal.positive(
      'Set as default?',
      `Make "${method.provider}" the default payment method?`,
      () => setDefaultPaymentMethod.mutate(method.id),
    )
  }

  return (
    <>
      <DashboardSectionHeader
        title="Payment Settings"
        subtitle="Configure how money moves through the platform."
      />

      <div className='mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3'>
        <div className='card lg:col-span-2'>
          <div className='flex items-start justify-between gap-4 border-b border-slate-100 pb-4'>
            <div>
              <h2 className='text-[16px] font-bold tracking-tight'>
                Student payment methods
              </h2>
              <p className='text-[13px] text-gray-500'>
                Shown on checkout. Learners send money here.
              </p>
            </div>
            <Button
              className='gap-2'
              onClick={() => {
                setEditingMethod(null)
                setPaymentMethodForm(emptyPaymentMethod)
                setShowAddMethod((prev) => !prev)
              }}
            >
              <FiPlus size={16} />
              Add method
            </Button>
          </div>

          <div className='divide-y  divide-slate-100'>
            {paymentMethods.length === 0 && (
              <p className='py-6 text-center text-[13px] text-gray-500'>
                No payment methods added.
              </p>
            )}
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className='flex sm:items-center flex-col sm:flex-row justify-between gap-4 py-4'
              >
                <div className='flex min-w-0 items-center   grow gap-3'>
                  <div className='size-9 shrink-0'>
                    <Avatar name={method.provider} />
                  </div>
                  <div className='min-w-0 leading-tight'>
                    <p className='text-[14px] font-semibold text-slate-900'>
                      {method.provider}
                    </p>
                    <p className='truncate text-[12px] text-gray-400'>
                      {method.account_name} · {method.account_number}
                    </p>
                  </div>
                  <div className='ml-auto'>
                     {method.is_default && 
                    <Badge badgeType='published'>
                     Default
                    </Badge>
                    }
                  </div>
                </div>

                <div className='flex  shrink-0 items-center gap-2'>
                  <Button
                    btnType='secondary'
                    className='h-8 px-3 text-[12px]'
                    onClick={() => openEditMethod(method)}
                  >
                    Edit
                  </Button>
                  {!method.is_default && (
                    <Button
                      btnType='secondary'
                      className='h-8 px-3 text-[12px]'
                      isLoading={
                        setDefaultPaymentMethod.isPending &&
                        setDefaultPaymentMethod.variables === method.id
                      }
                      onClick={() => handleSetDefaultPaymentMethod(method)}
                    >
                      Set as default
                    </Button>
                  )}
                  <Button
                    btnType='reject'
                    className='h-8 px-3 text-[12px]'
                    isLoading={
                      deletePaymentMethod.isPending &&
                      deletePaymentMethod.variables === method.id
                    }
                    onClick={() => handleDeletePaymentMethod(method)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {showAddMethod || editingMethod ? (
          <div className='card flex h-fit flex-col gap-1'>
            <div className='flex items-center justify-between gap-2'>
              <span className='text-[16px] font-bold'>
                {editingMethod ? 'Edit payment method' : 'Add payment method'}
              </span>
              <Button
                btnType='secondary'
                className='h-8 px-3 text-[12px]'
                onClick={closeMethodForm}
              >
                Cancel
              </Button>
            </div>
            <form className='flex flex-col gap-3' onSubmit={handleMethodSubmit}>
              <div>
                <Input
                  onChange={handleMethodChange}
                  label='Provider'
                  name='provider'
                  placeholder='eSewa'
                  value={paymentMethodForm.provider}
                />
              </div>
              <div>
                <Input
                  onChange={handleMethodChange}
                  label='Account name'
                  name='account_name'
                  placeholder='Sita Gurung'
                  value={paymentMethodForm.account_name}
                />
              </div>
              <div>
                <Input
                  onChange={handleMethodChange}
                  label='Account number / ID'
                  name='account_number'
                  placeholder='98XXXXXXXXXX'
                  value={paymentMethodForm.account_number}
                />
              </div>
              <div className='flex flex-col gap-2'>
                <label htmlFor='qr_image' className='font-semibold'>
                  QR image (optional)
                </label>
                <label className='flex h-[8rem] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-gray-300'>
                  <input
                    onChange={handleMethodChange}
                    type='file'
                    name='qr_image'
                    id='qr_image'
                    accept='image/*'
                    className='hidden'
                  />
                  <div className='flex gap-1 text-gray-500'>
                    <FiUploadCloud size={24} />
                    <span>
                      {paymentMethodForm.qr_image
                        ? paymentMethodForm.qr_image.name
                        : editingMethod?.qr_image
                          ? 'Upload new QR code (optional)'
                          : 'Upload QR code'}
                    </span>
                  </div>
                </label>
              </div>
              <div>
                <Input
                  onChange={handleMethodChange}
                  label='Note'
                  name='note'
                  placeholder='optional'
                  value={paymentMethodForm.note}
                />
              </div>
              <div className='mt-2'>
                <Button
                  btnType='primary'
                  type='submit'
                  isLoading={
                    addPaymentMethod.isPending || updatePaymentMethod.isPending
                  }
                  className='w-full'
                >
                  {editingMethod ? 'Update method' : 'Save method'}
                </Button>
              </div>
            </form>
          </div>
        ) : (
        <form className='card h-fit' onSubmit={handleCommissionSubmit}>
          <h2 className='text-[16px] font-bold tracking-tight'>
            Platform commission
          </h2>
          <p className='mt-1 text-[13px] text-gray-500'>
            Default share taken from every sale. Individual trainers can
            override this.
          </p>

          <div className='mt-5'>
            <label
              htmlFor='default-commission'
              className='text-[13px] font-semibold text-slate-900'
            >
              Default commission (%)
            </label>
            <div className='mt-2 flex items-center gap-3'>
              <div className='flex-1'>
                <Input
                  id='default-commission'
                  value={commission}
                  onChange={(e) => setCommissionInput(e.target.value)}
                />
              </div>
              <Button
                type='submit'
                isLoading={saveCommission.isPending}
              >
                Save
              </Button>
            </div>
          </div>

          <div className='mt-5 rounded-xl bg-blue-50/80 p-4'>
            <p className='text-[13px] font-semibold text-slate-900'>Example</p>
            <p className='mt-1 text-[14px] text-gray-700'>
              <span className='font-bold text-slate-900'>
                Rs. {formatNum(saleAmount)}
              </span>{' '}
              sale →{' '}
              <span className='font-bold text-slate-900'>
                Rs. {formatNum(platformAmount)}
              </span>{' '}
              platform ·{' '}
              <span className='font-bold text-slate-900'>
                Rs. {formatNum(trainerAmount)}
              </span>{' '}
              trainer
            </p>
          </div>
        </form>
        )}
      </div>
    </>
  )
}

export default AdminPaymentSettingsPage
