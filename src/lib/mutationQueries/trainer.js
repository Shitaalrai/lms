import api from "../../api/api";

export const trainerOverview = () => ({
  queryKey: ["trainerOverview"],
  queryFn: async () => {
    const res = await api.get("/api/trainer/analytics/overview/");
    return res.data;
  },
});

export const trainerTransactions = ()=>(
  {
    queryKey:["trainerTransactions"],
    queryFn: async ()=>{
      const res = await api.get("/api/trainer/transactions/");
      return res.data;
    }
  }
);

export const trainerPayouts = ()=>(
  {
    queryKey:["trainerpayouts"],
    queryFn: async ()=>{
      const res = await api.get("/api/trainer/payouts/");
      return res.data;
    }
  }
);