import { useQuery } from "@tanstack/react-query";
import api from "../../api/api";

export const trainerOverview = () => ({
  queryKey: ["trainerOverview"],
  queryFn: async () => {
    const res = await api.get("/api/trainer/analytics/overview/");
    return res.data;
  },
});

export const trainerTransactions = () => (
  {
    queryKey: ["trainerTransactions"],
    queryFn: async () => {
      const res = await api.get("/api/trainer/transactions/");
      return res.data;
    }
  }
);

export const trainerPayouts = () => (
  {
    queryKey: ["trainerpayouts"],
    queryFn: async () => {
      const res = await api.get("/api/trainer/payouts/");
      return res.data;
    }
  }
);

export const trainerCourses = () => (
  {
    // Separate key from the all-courses query on TrainerCoursesPage,
    // so published-only and all-status lists do not overwrite each other.
    queryKey: ["trainer-courses", "published"],
    queryFn: async () => {
      const res = await api.get("/api/courses/me/?status=published");
      return res.data;
    }

  }
)
export const getCategories = () => ({

  queryKey: ["course-categories-list"],
  queryFn: () => api.get("/api/courses/categories/").then((r) => r.data)

})
export const getAvatar = () => ({
  queryKey: ['profile-avatar'],
  queryFn: () => api.get('/api/profile/me/').then((res) => res.data),
  select: (profile) => profile.avatar,
  staleTime: 1000 * 60 * 30,
  refetchInterval: 1000 * 60 * 30,
})