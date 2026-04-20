import API from "../../../api/api";
import type { ApiResponse } from "../signup/types/api.types";
import type { LoginFormData } from "../signup/types/userTypes";

export const signupUser = async (data: FormData): Promise<ApiResponse<any>> => {
    const response = await API.post("/auth/signup", data);
    return response.data;
};

export const loginUser = async (data: LoginFormData): Promise<ApiResponse<any>> => {
    const response = await API.post('/auth/login', data);
    return response.data;
}