import { PaginatedResponse } from "../types/pagination";
import { apiRequest } from "./apiClient";

export type UserRole = "teacher" | "student";

export type User = {
    _id: string
    name: string
    email: string
    role: UserRole
    isActive?: boolean
    createdAt?: string
    updatedAt?: string
};

export type PaginatedUsersFilters = {
    page?: number
    limit?: number
    role?: UserRole
    isActive?: boolean,
    search?: string
};

export async function registerRequest(data: {
    name: string
    email: string
    password: string
}) {
    return apiRequest<{
        id: string
        email: string
    }>("/user", {
        method: "POST",
        body: JSON.stringify(data)
    });
}

export async function createUserAsTeacherRequest(
    data: {
        name: string
        email: string
        password: string
        role: UserRole
    },
    token?: string
) {
    return apiRequest<{
        id: string
        email: string
    }>("/admin/user", {
        method: "POST",
        token,
        body: JSON.stringify(data)
    });
}

export async function getUserById(
    id: string,
    token?: string
) {
    return apiRequest<User>(
        `/user/${id}`,
        { token }
    );
}

export async function listUsersRequest(
    filters?: PaginatedUsersFilters,
    token?: string
) {
    const query = new URLSearchParams();

    if (filters?.page) {
        query.append("page", String(filters.page));
    }

    if (filters?.limit) {
        query.append("limit", String(filters.limit));
    }

    if (filters?.role) {
        query.append("role", filters.role);
    }

    if (typeof filters?.isActive === "boolean") {
        query.append("isActive", String(filters.isActive));
    }

    if (filters?.search) {
        query.append("search", String(filters.search));
    }

    const queryString = query.toString();

    return apiRequest<PaginatedResponse<User>>(
        `/users${queryString ? `?${queryString}` : ""}`,
        { token }
    );
}

export async function updateUserRequest(
    id: string,
    data: {
        name?: string
        email?: string
        password?: string
        role?: UserRole
        isActive?: boolean
    },
    token?: string
) {
    return apiRequest<void>(
        `/user/${id}`,
        {
            method: "PUT",
            token,
            body: JSON.stringify(data)
        }
    );
}

export async function deleteUserRequest(
    id: string,
    token?: string
) {
    return apiRequest<void>(
        `/user/${id}`,
        {
            method: "DELETE",
            token
        }
    );
}

export async function activateUserRequest(
    id: string,
    token?: string
) {
    return apiRequest<void>(
        `/user/${id}/activate`,
        {
            method: "PATCH",
            token
        }
    );
}

export async function resetPasswordRequest(
    data: {
        currentPassword: string
        newPassword: string
    },
    token?: string
) {
    return apiRequest<void>(
        "/user/password",
        {
            method: "PATCH",
            token,
            body: JSON.stringify(data)
        }
    );
}