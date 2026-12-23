import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import TagInput from "../../components/ui/TagInput";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../api/api";
import toast from "react-hot-toast";

const AskQuestionModal = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [form, setForm] = useState({ title: "", content: "" });
    const [tags, setTags] = useState(["react", "node.js"]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const onClose = () => navigate("/forum");

    const handleSubmit = (e) => {
        e.preventDefault();
        const title = form.title.trim();
        const content = form.content.trim();

        if (!title) {
            toast.error("Title is required.");
            return;
        }

        if (content.length < 10) {
            toast.error("Details must be at least 10 characters.");
            return;
        }

        const data = {
            title,
            content,
            tags,
        };
        createQuestion.mutate(data);
    };
    const createQuestion = useMutation({
        mutationFn:async (questionData) =>{
            const res = await api.post("/api/forum/questions/",questionData);
            return res.data;
        },
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["form-questions"]});
            toast.success("Question posted successfully!");
            onClose();
        },
         onError: (error) => toast.error('Could not post question'),
    },
)

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={onClose}
        >
            <form
                onSubmit={handleSubmit}
                onClick={(e) => e.stopPropagation()}
                className="flex w-full max-w-xl flex-col gap-4 rounded-2xl bg-white p-6"
            >
                <h2 className="text-[22px] font-bold tracking-tight">Ask a question</h2>

                <Input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    label={"Title"}
                    id={"title"}
                    placeholder="Title: e.g. How do I fetch data in Next.js 15?"
                />
                <label htmlFor="content" className=" block text-[13px] font-semibold text-slate-900">
                    Details
                </label>
                <textarea
                    name="content"
                    value={form.content}
                    onChange={handleChange}
                    rows={6}
                    id="content"
                    placeholder="Details: explain what you tried and what happened..."
                    className="resize-none rounded-xl border border-slate-200 px-4 py-2.5 outline-nonetext-sm text-slate-900 outline-none transition-[border-color,box-shadow] placeholder:text-slate-500 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60 focus:shadow-[0_0_12px_rgba(148,163,184,0.35)]"
                />
                <TagInput
                    id="tags"
                    name="tags"
                    label="Tags (upto 3)"
                    value={tags}
                    onChange={setTags}
                    maxTags={3}
                    placeholder="Tags (comma separated): nextjs, react"
                />


                <div className="flex justify-end gap-3">
                    <Button type="button" btnType="secondary" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" btnType="primary"
                    
                        isLoading={createQuestion.isPending}
                    >
                        Post question
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default AskQuestionModal;