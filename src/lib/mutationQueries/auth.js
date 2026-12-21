import toast from "react-hot-toast"
import api from "../../api/api"

export const loginMutation = (login, queryClient) => ({
    mutationFn: (credentials) => api.post("/api/auth/login/", credentials).then((r) => r.data),
    onSuccess: (data) => {

        const { user, token } = data
        login(user, token)
        toast.success("Login successful")
        queryClient.invalidateQueries({ queryKey: ['profile-avatar'] })

    },
    onError: (err) => {
        const errResponse = err?.response?.data?.error?.message || "Something went wrong!"
        if (errResponse)
            toast.error(errResponse)
    }
})
export const registerMutation = (navigate) => ({
    mutationFn: (credentials) => api.post("/api/auth/sign-up/", credentials).then((r) => r.data),
    onSuccess: (data, variables) => {
        toast.success("Check email for verification.")
        navigate("/verify-email", { state: { email: variables.email } })
    },
    onError: (err) => {
        const emailErr = err.response?.data?.email || "Something went wrong!"
        if (emailErr) {
            toast.error(emailErr[0])
            return;
        }

        const errResponse = err?.response?.data?.error?.message || "Something went wrong!"
        toast.error(errResponse)
    }
})
export const resetMutation = (navigate) => ({
    mutationFn: ({ email }) => api.post("/api/auth/password-reset/request/", { email }).then((r) => r.data),
    onSuccess: (data, variables) => {
        toast.success("Check email for reset detail.")
        navigate('/reset-password/confirm', { state: { email: variables.email } })
    },
    onError: (err) => {
        console.log(err);

        const errResponse = err?.response?.data?.error?.message || "Something went wrong!"
        toast.error(errResponse)
    }
})