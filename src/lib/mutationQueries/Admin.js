import api from "../../api/api";

export const adminOverviewQuery = () => ({
    queryKey: ["admin-overview"],
    queryFn: () => api.get("/api/admin/analytics/overview/").then((r) => r.data)
})
export const adminNotificationQuery = ()=>({
    queryKey:["admin-notification"],
    queryFn:()=>api.get("/api/admin/notifications/", { params: { page_size: 100 } }).then((r) => r.data)
})