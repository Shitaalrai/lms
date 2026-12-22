import api from "../../api/api"

export const getLearnerProfile = () => ({

    queryKey: ["learner-profile"],
    queryFn: () => api.get("/api/profile/me/").then((r) => r.data)

})

export const enrollments = () => ({
    queryKey: ["learner-Enrollment"],
    queryFn: async () => {
        const res = await api.get("/api/enrollments/me/");
        return res.data;
    }

});

export const learnercourseData = () => ({
    queryKey: ["learner-Courses"],
    queryFn: async () => {
        const res = await api.get("/api/courses/")
        return res.data;
    }
});

export const learnerTrending = () => ({
    queryKey: ["learner-Trending"],
    queryFn: async () => {
        const res = await api.get("/api/courses/searches/trending/?limit=4&timeframe=daily")
        return res.data;
    }
})

export const learnerForums = () => ({
    queryKey: ["learnerForum"],
    queryFn: async () => {
        const res = await api.get("/api/forum/questions/?page_size=3&sort=newest")
        return res.data;
    }

})