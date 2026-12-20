import { useState } from 'react'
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

const methodsKey = ['admin-system-payment-methods']
const showError = (error, message) =>
  toast.error(error?.response?.data?.message ?? message)

const AdminPaymentSettingsPage = () => {
  const queryClient = useQueryClient()

  const [commissionInput, setCommissionInput] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingMethod, setEditingMethod] = useState(null)
  const [form, setForm] = useState(emptyPaymentMethod)

  const { data: commissionData, isPending: commissionPending } = useQuery(
    adminCourseCommissionQuery(),
  )
  const { data: paymentMethods = [], isPending: methodsPending } = useQuery(
    adminSystemPaymentMethodsQuery(),
  )

  const closeForm = () => {
    setShowForm(false)
    setEditingMethod(null)
    setForm(emptyPaymentMethod)
  }

  const saveCommission = useMutation({
    mutationFn: (value) =>
      api
        .patch('/api/admin/courses/commission/', {
          course_commission_percentage: value,
        })
        .then((res) => res.data),
    onSuccess: (data) => {
      toast.success('Commission updated.')
      queryClient.invalidateQueries({ queryKey: ['admin-course-commission'] })
      setCommissionInput(data.course_commission_percentage)
    },
    onError: (error) => showError(error, 'Could not delete payment method.'),
  })

  const saveMethod = useMutation({
    mutationFn: () => {
      const formData = new FormData()
      formData.append('provider', form.provider)
      formData.append('account_name', form.account_name)
      formData.append('account_number', form.account_number)
      formData.append('note', form.note)
      if (form.qr_image) formData.append('qr_image', form.qr_image)

      const url = '/api/admin/system-payment-methods/'
      return editingMethod
        ? api.patch(`${url}${editingMethod.id}/`, formData)
        : api.post(url, formData)
    },
    onSuccess: () => {
      toast.success(editingMethod ? 'Payment method updated.' : 'Payment method added.')
      queryClient.invalidateQueries({ queryKey: methodsKey })
      closeForm()
    },
    onError: (error) => showError(error, 'Could not delete payment method.'),
  })

  const deleteMethod = useMutation({
    mutationFn: (id) => api.delete(`/api/admin/system-payment-methods/${id}/`),
    onSuccess: () => {
      toast.success('Payment method deleted.')
      queryClient.invalidateQueries({ queryKey: methodsKey })
    },
    onError: (error) => showError(error, 'Could not delete payment method.'),
  })

  const setDefaultMethod = useMutation({
    mutationFn: (id) =>
      api.patch(`/api/admin/system-payment-methods/${id}/`, { is_default: true }),
    onSuccess: () => {
      toast.success('Default payment method updated.')
      queryClient.invalidateQueries({ queryKey: methodsKey })
    },
    onError: (error) => showError(error, 'Could not delete payment method.'),
  })

  if (commissionPending || methodsPending) {
    return <Loader fullPage={true} label='' />
  }

  const commission =
    commissionInput ?? commissionData.course_commission_percentage
  const saleAmount = 4999
  const platformAmount = Math.round((saleAmount * (Number(commission) || 0)) / 100)
  const trainerAmount = saleAmount - platformAmount

  const handleCommissionSubmit = (e) => {
    e.preventDefault()
    const value = String(commission).trim()
    if (!value) return toast.error('Enter a commission percentage.')
    saveCommission.mutate(value)
  }

  const handleChange = (e) => {
    const { name, value, type, files } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'file' ? (files?.[0] ?? null) : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    saveMethod.mutate()
  }

  const openAdd = () => {
    if (showForm && !editingMethod) return closeForm() // click again to close
    setEditingMethod(null)
    setForm(emptyPaymentMethod)
    setShowForm(true)
  }

  const openEdit = (method) => {
    setEditingMethod(method)
    setForm({
      provider: method.provider || '',
      account_name: method.account_name || '',
      account_number: method.account_number || '',
      note: method.note || '',
      qr_image: null,
    })
    setShowForm(true)
  }

  const handleDelete = (method) => {
    confirmModal.negative(
      'Delete payment method?',
      `Are you sure you want to delete this "${method.provider}" payment method?`,
      () => deleteMethod.mutate(method.id),
    )
  }

  const handleSetDefault = (method) => {
    confirmModal.positive(
      'Set as default?',
      `Make "${method.provider}" the default payment method?`,
      () => setDefaultMethod.mutate(method.id),
    )
  }

  return (
    <>
      <DashboardSectionHeader
        title='Payment Settings'
        subtitle='Configure how money moves through the platform.'
      />

      <div className='mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3'>
        {/* LEFT: list of payment methods */}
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
            <Button className='gap-2' onClick={openAdd}>
              <FiPlus size={16} />
              Add method
            </Button>
          </div>

          <div className='divide-y divide-slate-100'>
            {paymentMethods.length === 0 && (
              <p className='py-6 text-center text-[13px] text-gray-500'>
                No payment methods added.
              </p>
            )}

            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className='flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center'
              >
                <div className='flex min-w-0 grow items-center gap-3'>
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
                  {method.is_default && (
                    <Badge badgeType='published' className='ml-auto'>
                      Default
                    </Badge>
                  )}
                </div>

                <div className='flex shrink-0 items-center gap-2'>
                  <Button
                    btnType='secondary'
                    className='h-8 px-3 text-[12px]'
                    onClick={() => openEdit(method)}
                  >
                    Edit
                  </Button>
                  {!method.is_default && (
                    <Button
                      btnType='secondary'
                      className='h-8 px-3 text-[12px]'
                      isLoading={
                        setDefaultMethod.isPending &&
                        setDefaultMethod.variables === method.id
                      }
                      onClick={() => handleSetDefault(method)}
                    >
                      Set as default
                    </Button>
                  )}
                  <Button
                    btnType='reject'
                    className='h-8 px-3 text-[12px]'
                    isLoading={
                      deleteMethod.isPending &&
                      deleteMethod.variables === method.id
                    }
                    onClick={() => handleDelete(method)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: add/edit form OR commission */}
        {showForm ? (
          <div className='card flex h-fit flex-col gap-1'>
            <div className='flex items-center justify-between gap-2'>
              <span className='text-[16px] font-bold'>
                {editingMethod ? 'Edit payment method' : 'Add payment method'}
              </span>
              <Button
                btnType='secondary'
                className='h-8 px-3 text-[12px]'
                onClick={closeForm}
              >
                Cancel
              </Button>
            </div>

            <form className='flex flex-col gap-3' onSubmit={handleSubmit}>
              <Input
                onChange={handleChange}
                label='Provider'
                name='provider'
                placeholder='eSewa'
                value={form.provider}
              />
              <Input
                onChange={handleChange}
                label='Account name'
                name='account_name'
                placeholder='Sita Gurung'
                value={form.account_name}
              />
              <Input
                onChange={handleChange}
                label='Account number / ID'
                name='account_number'
                placeholder='98XXXXXXXXXX'
                value={form.account_number}
              />

              <div className='flex flex-col gap-2'>
                <label htmlFor='qr_image' className='font-semibold'>
                  QR image (optional)
                </label>
                <label className='flex h-[8rem] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-gray-300'>
                  <input
                    onChange={handleChange}
                    type='file'
                    name='qr_image'
                    id='qr_image'
                    accept='image/*'
                    className='hidden'
                  />
                  <div className='flex gap-1 text-gray-500'>
                    <FiUploadCloud size={24} />
                    <span>
                      {form.qr_image?.name ||
                        (editingMethod?.qr_image
                          ? 'Upload new QR code (optional)'
                          : 'Upload QR code')}
                    </span>
                  </div>
                </label>
              </div>

              <Input
                onChange={handleChange}
                label='Note'
                name='note'
                placeholder='optional'
                value={form.note}
              />

              <Button
                type='submit'
                btnType='primary'
                className='mt-2 w-full'
                isLoading={saveMethod.isPending}
              >
                {editingMethod ? 'Update method' : 'Save method'}
              </Button>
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
                <Button type='submit' isLoading={saveCommission.isPending}>
                  Save
                </Button>
              </div>
            </div>

            <div className='mt-5 rounded-xl bg-blue-50/80 p-4'>
              <p className='text-[13px] font-semibold text-slate-900'>Example</p>
              <p className='mt-1 text-[14px] text-gray-700'>
                <b className='text-slate-900'>Rs. {formatNum(saleAmount)}</b> sale →{' '}
                <b className='text-slate-900'>Rs. {formatNum(platformAmount)}</b>{' '}
                platform ·{' '}
                <b className='text-slate-900'>Rs. {formatNum(trainerAmount)}</b>{' '}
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