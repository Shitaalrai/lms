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
    queryFn:()=>api.get("/api/admin/categories/tree").then((r) => r.data),

})
export const adminOrdersQuery = ()=>({
    queryKey:["admin-orders"],
    queryFn:()=>api.get("/api/admin/orders",{ params: { page_size: 100 } }).then((r) => r.data)
})
export const adminFinanceTransactionsQuery = () => ({
    queryKey: ["admin-finance-transactions"],
    queryFn: () => api.get("/api/admin/finance/transaction-history/", { params: { page_size: 100 } }).then((r) => r.data)
})
export const adminFinancePayoutsQuery = () => ({
    queryKey: ["admin-finance-payouts"],
    queryFn: () => api.get("/api/admin/finance/payout-history/", { params: { page_size: 100 } }).then((r) => r.data)
})
export const adminCourseCommissionQuery = () => ({
    queryKey: ["admin-course-commission"],
    queryFn: () => api.get("/api/admin/courses/commission/").then((r) => r.data)
})
export const adminSystemPaymentMethodsQuery = () => ({
    queryKey: ["admin-system-payment-methods"],
    queryFn: () => api.get("/api/admin/system-payment-methods/").then((r) => r.data)
})