import { useFocusEffect } from "@react-navigation/native";
import {
    useCallback,
    useEffect,
    useRef,
    useState
} from "react";
import { Alert } from "react-native";
import { getPosts, searchPosts } from "../services/posts";

const LIMIT = 10;

export default function usePosts() {
    const [posts, setPosts] = useState<any[]>([]);
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [page, setPage] = useState(1);
    const [hasNextPage, setHasNextPage] = useState(true);
    const [loading, setLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    const loadingMoreRef = useRef(false);
    const loadedPagesRef = useRef(new Set<number>());

    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebouncedSearch(search);
        }, 400);

        return () => clearTimeout(timeout);
    }, [search]);

    async function loadPosts(
        targetPage = 1,
        reset = false
    ) {
        if (loadingMoreRef.current) {
            return;
        }

        if (
            loadedPagesRef.current.has(targetPage) &&
            !reset
        ) {
            return;
        }

        loadingMoreRef.current = true;

        if (targetPage === 1) {
            setLoading(true);
        } else {
            setLoadingMore(true);
        }

        try {
            const response =
                debouncedSearch
                    ? await searchPosts(
                        debouncedSearch,
                        targetPage,
                        LIMIT
                    )
                    : await getPosts(
                        targetPage,
                        LIMIT
                    );

            const incomingPosts = response.data || [];
            const pagination = response.pagination;

            loadedPagesRef.current.add(targetPage);

            setHasNextPage(pagination?.hasNextPage ?? false);

            setPage(targetPage);

            setPosts(previous => {
                const merged = reset
                    ? incomingPosts
                    : [
                        ...previous,
                        ...incomingPosts
                    ];

                return merged.filter((post, index, self) => index === self.findIndex(p => p._id === post._id));
            });
        } catch (error: any) {
            Alert.alert(
                "Erro",
                error?.message ||
                "Não foi possível carregar os posts."
            );
        } finally {
            loadingMoreRef.current = false;

            setLoading(false);
            setLoadingMore(false);
        }
    }

    function refreshPosts() {
        loadedPagesRef.current.clear();
        loadPosts(1, true);
    }

    function handleLoadMore() {
        if (
            loading ||
            loadingMore ||
            !hasNextPage
        ) {
            return;
        }

        loadPosts(page + 1);
    }

    function handleSearch(text: string) {
        setPosts([]);
        setPage(1);
        setHasNextPage(true);
        loadedPagesRef.current.clear();
        setSearch(text);
    }

    useFocusEffect(
        useCallback(() => {
            refreshPosts();
        }, [debouncedSearch])
    );

    return {
        posts,

        search,
        setSearch: handleSearch,

        loading,
        loadingMore,

        loadPosts,
        refreshPosts,
        handleLoadMore
    };
}