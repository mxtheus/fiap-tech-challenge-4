import {
    useFocusEffect
} from "@react-navigation/native";

import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";
import { Alert } from "react-native";
import {
    activateUserRequest,
    deleteUserRequest,
    listUsersRequest,
    type User,
    type UserRole
} from "../services/user";
import { PaginationMetadata } from "../types/pagination";

export function useUsers() {
    const loadingMoreRef = useRef(false);
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [role, setRole] = useState<UserRole | "">("");
    const [isActive, setIsActive] = useState<boolean | undefined>(undefined);
    const [confirmBlock, setConfirmBlock] = useState(false);
    const [confirmActivate, setConfirmActivate] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [pagination, setPagination] = useState<PaginationMetadata>({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 1,
        hasNextPage: false,
        hasPreviousPage: false
    });

    useEffect(() => {
        const timeout = setTimeout(() => { setDebouncedSearch(search) }, 400);

        return () => clearTimeout(timeout);
    }, [search]);

    async function loadUsers(
        page = 1,
        append = false
    ) {
        if (append) {
            if (
                loadingMoreRef.current ||
                loadingMore
            ) {
                return;
            }

            loadingMoreRef.current = true;

            setLoadingMore(true);
        } else {
            setLoading(true);
        }

        try {
            const response = await listUsersRequest({
                page,
                limit: 10,
                search: debouncedSearch || undefined,
                role: role || undefined,
                isActive
            });

            const { data, pagination } = response as any;

            setPagination(pagination);

            setUsers(prev => {
                if (!append) {
                    return data;
                }

                const merged = [...prev, ...data];

                return merged.filter((user, index, self) => index === self.findIndex(u => u._id === user._id));
            })
        } catch (error: any) {
            Alert.alert(
                "Erro",
                error?.message ||
                "Não foi possível carregar os usuários."
            );
        } finally {
            loadingMoreRef.current = false;

            setLoading(false);
            setLoadingMore(false);
        }
    }

    const refreshUsers = useCallback(() => {
        loadUsers(1)
    }, [debouncedSearch, role, isActive]);

    useFocusEffect(
        useCallback(() => {
            refreshUsers();
        }, [refreshUsers])
    );

    async function handleLoadMore() {
        if (
            loadingMoreRef.current ||
            loadingMore ||
            loading ||
            !pagination.hasNextPage
        ) {
            return;
        }

        await loadUsers(pagination.page + 1, true);
    }

    async function handleBlock() {
        if (!selectedUser) {
            return;
        }

        try {
            await deleteUserRequest(selectedUser._id);
            setConfirmBlock(false);
            setSelectedUser(null);
            refreshUsers();
            Alert.alert("Sucesso", "Usuário bloqueado com sucesso.");
        } catch (error: any) {
            Alert.alert(
                "Erro",
                error?.message ||
                "Não foi possível bloquear o usuário."
            );
        }
    }

    async function handleActivate() {
        if (!selectedUser) {
            return;
        }

        try {
            await activateUserRequest(selectedUser._id);
            setConfirmActivate(false);
            setSelectedUser(null);
            refreshUsers();
            Alert.alert("Sucesso", "Usuário ativado com sucesso.");
        } catch (error: any) {
            Alert.alert(
                "Erro",
                error?.message ||
                "Não foi possível ativar o usuário."
            );
        }
    }

    function clearFilters() {
        setSearch("");
        setDebouncedSearch("");
        setRole("");
        setIsActive(undefined);
    }

    const activeFiltersCount = useMemo(() => {
        let total = 0;

        if (debouncedSearch) {
            total++;
        }

        if (role) {
            total++;
        }

        if (typeof isActive === "boolean") {
            total++;
        }

        return total;
    }, [debouncedSearch, role, isActive])

    return {
        users,
        loading,
        loadingMore,

        pagination,

        search,
        setSearch,

        showFilters,
        setShowFilters,

        role,
        setRole,

        isActive,
        setIsActive,

        confirmBlock,
        setConfirmBlock,

        confirmActivate,
        setConfirmActivate,

        selectedUser,
        setSelectedUser,

        activeFiltersCount,

        handleLoadMore,
        handleBlock,
        handleActivate,

        clearFilters
    }
}