import { useQueries } from "@tanstack/react-query";
import api from "../../api/api";

const countOf = (url, params) =>
    api.get(url, { params: { ...params, page_size: 1 } }).then((r) => r.data.count);

export default function useAdminBadges() {
    const results = useQueries({
        queries: [
            {
                queryKey: ["admin-badges", "orders"],
                queryFn: () => countOf("/api/admin/orders/", { status: "PAYMENT_UNDER_REVIEW" }),
                refetchInterval: 60_000,
            },
            {
                queryKey: ["admin-badges", "courses"],
                queryFn: () => countOf("/api/admin/courses/", { status: "in_review" }),
                refetchInterval: 60_000,
            },
            {
                queryKey: ["admin-badges", "trainers"],
                queryFn: () => countOf("/api/admin/trainers/profiles/", { review_status: "pending" }),
                refetchInterval: 60_000,
            },
            {
                queryKey: ["admin-badges", "notifications"],
                queryFn: () => countOf("/api/admin/notifications/", { is_read: false }),
                refetchInterval: 60_000,
            },
        ],
    });

    const ordersResult = results[0];
    const coursesResult = results[1];
    const trainersResult = results[2];
    const notificationsResult = results[3];

    return {
        orders: ordersResult.data ?? 0,
        courses: coursesResult.data ?? 0,
        trainers: trainersResult.data ?? 0,
        notifications:notificationsResult.data ?? 0
    };
}