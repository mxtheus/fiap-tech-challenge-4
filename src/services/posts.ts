import { PaginatedResponse } from "../types/pagination";
import { apiRequest } from "./apiClient";

export type Post = {
    id: string
    title: string
    content: string
    isDraft: boolean
};

export function getPosts(page = 1, limit = 100) {
    return apiRequest<PaginatedResponse<Post>>(`/posts?page=${page}&limit=${limit}`);
}

export function searchPosts(keyword: string, page = 1, limit = 100) {
    return apiRequest<PaginatedResponse<Post>>(
        `/posts/search?keyword=${encodeURIComponent(keyword)}&page=${page}&limit=${limit}`
    );
}

export function getPostById(id: string) {
    return apiRequest<Post>(`/posts/${id}`);
}

export function createPost(data: {
    title: string
    content: string
    isDraft: boolean
}) {
    return apiRequest<Post>(`/posts`, {
        method: "POST",
        body: JSON.stringify(data)
    });
}

export function updatePost(
    id: string,
    data: {
        title: string
        content: string
        isDraft: boolean
    }
) {
    return apiRequest<Post>(`/posts/${id}`, {
        method: "PUT",
        body: JSON.stringify(data)
    });
}

export function deletePost(id: string) {
    return apiRequest<void>(`/posts/${id}`, {
        method: "DELETE"
    });
}