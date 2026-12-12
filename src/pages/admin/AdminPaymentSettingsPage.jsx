import React from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { FiPlus } from 'react-icons/fi'

const paymentMethods = [
  {
    id: 'esewa',
    name: 'eSewa',
    detail: '98XXXXXXXX · QR uploaded',
    is_default: true,
  },
  {
    id: 'khalti',
    name: 'Khalti',
    detail: '98XXXXXXXX · QR uploaded',
    is_default: false,
  },
  {
    id: 'nabil',
    name: 'Nabil Bank',
    detail: 'A/C 0123 4567 8901 · Lunar Pvt. Ltd.',
    is_default: false,
  },
]

const AdminPaymentSettingsPage = () => {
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
            <Button className='gap-2'>
              <FiPlus size={16} />
              Add method
            </Button>
          </div>

          <div className='divide-y  divide-slate-100'>
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className='flex sm:items-center flex-col sm:flex-row justify-between gap-4 py-4'
              >
                <div className='flex min-w-0 items-center   grow gap-3'>
                  <div className='size-9 shrink-0'>
                    <Avatar name={method.name} />
                  </div>
                  <div className='min-w-0 leading-tight'>
                    <p className='text-[14px] font-semibold text-slate-900'>
                      {method.name}
                    </p>
                    <p className='truncate text-[12px] text-gray-400'>
                      {method.detail}
                    </p>
                  </div>
                  <div className='ml-auto'>
                  <Badge  badgeType='published'>Active</Badge>

                  </div>
                </div>

                <div className='flex  shrink-0 items-center gap-2'>
                  <Button btnType='secondary' className='h-8 px-3 text-[12px]'>
                    Edit
                  </Button>
                  {method.is_default === false && (
                    <Button btnType='secondary' className='h-8 px-3 text-[12px]'>
                      Set as default
                    </Button>
                  )}
                  <Button btnType='reject' className='h-8 px-3 text-[12px]'>
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className='card h-fit'>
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
                <Input id='default-commission' defaultValue='15' />
              </div>
              <Button >Save</Button>
            </div>
          </div>

          <div className='mt-5 rounded-xl bg-blue-50/80 p-4'>
            <p className='text-[13px] font-semibold text-slate-900'>Example</p>
            <p className='mt-1 text-[14px] text-gray-700'>
              <span className='font-bold text-slate-900'>Rs. 4,999</span> sale →{' '}
              <span className='font-bold text-slate-900'>Rs. 750</span> platform
              ·{' '}
              <span className='font-bold text-slate-900'>Rs. 4,249</span> trainer
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default AdminPaymentSettingsPage
