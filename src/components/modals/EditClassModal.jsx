import React, { useState } from 'react'
import Modal from '../ui/Modal'
import Input from '../ui/Input';
import Button from '../ui/Button';

const EditClassModal = ({ onlineClass, onClose }) => {
    const [form, setForm] = useState({
        title: onlineClass?.title || '',
        description: onlineClass?.description || '',
        platform: onlineClass?.platform || '',
        meeting_url: onlineClass?.meeting_url || '',
        start_at: onlineClass?.start_at,
        end_at: onlineClass?.end_at,
    })
    return (
        <Modal
            title="Schedule a class"
            subtitle="Update the time or meeting link. Students will see the changes."
            onClose={onClose}
        >

            <form className="flex flex-col mt-5 gap-4">
                <div className="flex flex-col gap-2">
                    <Input
                        type="text"
                        id={"title"}
                        name="title"
                        label={"Title"}
                        value={form.title}
                        className="border-2"
                        placeholder="Live Q&A session"
                    />
                    <Input
                        type="text"
                        id={"time"}
                        name="time"
                        label={"Time"}
                        className="border-2"
                        placeholder="Dec 26, 2026 7:00 PM"
                    />
                    <Input
                        type="text"
                        id={"link"}
                        name="link"
                        label={"Meeting link"}
                        className="border-2"
                        value={form.meeting_url}
                        placeholder="https://meet.google.com/...."
                    />
                    <Input
                        type="text"
                        id={"course"}
                        name="course"
                        label={"Course"}
                        className="border-2"
                        value={form.platform}
                        placeholder="React & Node.js Bootcamp"
                    />
                </div>
                <div className="w-full">
                    <Button btnType="primary" className="w-full">
                        Schedule class
                    </Button>
                </div>
            </form>
        </Modal>
    )
}

export default EditClassModal