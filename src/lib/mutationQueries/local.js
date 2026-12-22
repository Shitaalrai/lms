import api from "../../api/api";

export const forumQuestion =()=>({
    queryKey:["form-questions"],
    queryFn: async ()=>{
        const res = await api.get("/api/forum/questions/");
        return res.data;
    }
})

export const forumTags = () => ({
    queryKey: ["forum-tags"],
    queryFn: async () => {
        const res = await api.get("/api/forum/tags/?page_size=10");
        return res.data;
    }
})

export const forumQuestionDetail = (questionId) => ({
    queryKey: ["forum-question", questionId],
    queryFn: async () => {
        const res = await api.get(`/api/forum/questions/${questionId}/`);
        return res.data;
    },
    enabled: Boolean(questionId),
})

export const forumQuestionAnswers = (questionId) => ({
    queryKey: ["forum-question-answers", questionId],
    queryFn: async () => {
        const res = await api.get(`/api/forum/questions/${questionId}/answers/`);
        return res.data;
    },
    enabled: Boolean(questionId),
})