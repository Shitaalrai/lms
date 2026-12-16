import React from 'react'
import Modal from '../ui/Modal'

const TrainerModal = ({ trainer, onClose }) => {

    console.log(trainer, "Trainer ko data");
    if (!trainer) return null

    return (
        <Modal title='Trainer details' subtitle='Trainer information' onClose={onClose}>
             THis is trainer modal
        </Modal>

    )
}

export default TrainerModal