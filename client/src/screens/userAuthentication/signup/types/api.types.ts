export type ApiResponse<T> ={
    success: boolean;
    message: string;
    data: T;
    token: T;
    error?: string;
}

export type LoginResponse = ApiResponse<{
    token: string;
    user: {
        id: string;
        name: string;
        email: string;
    };
}>;

export type ApiError = {
    message: string;
    statusCode: number;
}