import api from "../../api/api";

export const forumQuestion =()=>({
    queryKey:["formquestions"],
    queryFn: async ()=>{
        const res = await api.get("/api/forum/questions/");
        return res.data;
    }
})