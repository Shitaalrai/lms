import api from "../../api/api";

export const adminOverviewQuery = () => ({
    queryKey: ["admin-overview"],
    queryFn: () => api.get("/api/admin/analytics/overview/").then((r) => r.data)
})
export const adminNotificationQuery = ()=>({
    queryKey:["admin-notification"],
    queryFn:()=>api.get("/api/admin/notifications/", { params: { page_size: 100 } }).then((r) => r.data)
})
export const adminUsersQuery = ()=>({
    queryKey:["admin-users"],
    queryFn:()=>api.get("/api/admin/users", { params: { page_size: 100 } }).then((r) => r.data)
})
export const adminTrainersQuery = ()=>({
    queryKey:["admin-trainers"],
    queryFn:()=>api.get("/api/admin/trainers/profiles", { params: { page_size: 100 } }).then((r) => r.data)
})
export const adminCoursesQuery = ()=>({
    queryKey:["admin-courses"],
    queryFn:()=>api.get("/api/admin/courses", { params: { page_size: 100 } }).then((r) => r.data)
})
export const adminCategoryQuery = ()=>({
    queryKey:["admin-categories"],
    queryFn:()=>api.get("/api/admin/categories/tree").then((r) => r.data)
})
export const adminOrdersQuery = ()=>({
    queryKey:["admin-orders"],
    queryFn:()=>api.get("/api/admin/orders",{ params: { page_size: 100 } }).then((r) => r.data)
})