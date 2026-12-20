import api from "../../api/api"

export const enrollments =()=>({
    queryKey:["learnerEnrollment"],
    queryFn: async ()=>{
        const res = await api.get("/api/enrollments/me/");
        return res.data;
    }

});

export const learnercourseData =()=>({
    queryKey:["learnerCourses"],
    queryFn: async ()=>{
        const res = await api.get("/api/courses/")
        return res.data;
    }
});

export const learnerTrending = ()=>({
    queryKey:["learnerTrending"],
    queryFn: async ()=>{
        const res= await api.get("/api/courses/searches/trending/?limit=4&timeframe=daily")
        return res.data;
    }
})

export const learnerForums = ()=>({
    queryKey:["learnerForum"],
    queryFn: async ()=>{
        const res= await api.get("/api/forum/questions/?page_size=3&sort=newest")
        return res.data;
    }

})