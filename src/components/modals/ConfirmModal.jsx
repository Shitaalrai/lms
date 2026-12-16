import React from 'react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'

const ConfirmModal = ({
  show = false,
  close,
  title = 'Are you sure?',
  message,
  variant = 'confirm',
  acceptLabel,
  cancelLabel = 'Cancel',
  onAccept,
}) => {
  if (!show) return null

  const isReject = (variant === 'reject')

  return (
    <Modal title={title} onClose={close}>
      {message && (
        <p className='mt-3 text-[13px] leading-relaxed text-gray-600'>
          {message}
        </p>
      )}

      <div className='mt-6 flex justify-end gap-3'>
        <Button btnType='secondary' onClick={close}>
          {cancelLabel}
        </Button>
        <Button
          btnType={isReject ? 'reject' : 'primary'}
          onClick={onAccept}
        >
          {acceptLabel ?? (isReject ? 'Reject' : 'Confirm')}
        </Button>
      </div>
    </Modal>
  )
}

export default ConfirmModal
