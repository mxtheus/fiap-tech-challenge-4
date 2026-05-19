import {
    StyleSheet,
    Text,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import ConfirmModal from "../components/ConfirmModal";
import Button from "../components/ui/Button";
import UsersFilters from "../components/users/UsersFilters";
import UsersList from "../components/users/UsersList";
import { useUsers } from "../hooks/useUsers";
import { theme } from "../styles/theme";

function UsersPage() {
    const navigation = useNavigation<any>();
    const {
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

        setSelectedUser,

        activeFiltersCount,

        handleLoadMore,
        handleBlock,
        handleActivate,

        clearFilters
    } = useUsers();

    return (
        <SafeAreaView
            style={styles.safeArea}
            edges={["top"]}
        >
            <View style={styles.container}>
                <View style={styles.hero}>
                    <View style={styles.heroBlock}>
                        <View style={styles.heroText}>
                            <Text style={styles.greeting}>
                                Usuários
                            </Text>

                            <Text style={styles.subtitle}>
                                Gerencie alunos e professores
                            </Text>
                        </View>

                        <View style={styles.heroIcon}>
                            <Ionicons
                                name="people-outline"
                                size={26}
                                color={theme.colors.white}
                            />
                        </View>
                    </View>

                    <View style={styles.heroFooter}>
                        <Text style={styles.heroInfo}>
                            {pagination.total} usuário(s) encontrado(s)
                        </Text>

                        <Text style={styles.heroInfo}>
                            Página {pagination.page} de {pagination.totalPages}
                        </Text>
                    </View>
                </View>

                <View style={styles.topActions}>
                    <Button onPress={() => navigation.navigate("CreateUser")}>
                        + Novo Usuário
                    </Button>
                </View>

                <UsersFilters
                    search={search}
                    onSearchChange={setSearch}
                    showFilters={showFilters}
                    setShowFilters={setShowFilters}
                    activeFiltersCount={activeFiltersCount}
                    role={role}
                    setRole={setRole}
                    isActive={isActive}
                    setIsActive={setIsActive}
                    onClear={clearFilters}
                />

                {loading && (
                    <View style={styles.centerState}>
                        <Text style={styles.stateText}>
                            Carregando usuários...
                        </Text>
                    </View>
                )}

                {!loading &&
                    users.length === 0
                    && (
                        <View style={styles.emptyState}>
                            <Ionicons
                                name="people-outline"
                                size={56}
                                color={theme.colors.secondary}
                            />

                            <Text style={styles.emptyTitle}>
                                Nenhum usuário
                            </Text>

                            <Text style={styles.emptyText}>
                                Nenhum usuário encontrado para os filtros selecionados.
                            </Text>
                        </View>
                    )}

                {!loading &&
                    users.length > 0
                    && (
                        <UsersList
                            users={users}
                            loadingMore={loadingMore}
                            onLoadMore={handleLoadMore}
                            onEdit={user => navigation.navigate("EditUser", { id: user._id })}
                            onBlock={user => {
                                setSelectedUser(user);
                                setConfirmBlock(true);
                            }}
                            onActivate={user => {
                                setSelectedUser(user);
                                setConfirmActivate(true);
                            }}
                        />
                    )}
            </View>

            <ConfirmModal
                open={confirmBlock}
                title="Bloquear usuário"
                description="Deseja bloquear o acesso deste usuário?"
                onCancel={() => setConfirmBlock(false)}
                onConfirm={handleBlock}
            />

            <ConfirmModal
                open={confirmActivate}
                title="Ativar usuário"
                description="Deseja liberar o acesso deste usuário?"
                onCancel={() => setConfirmActivate(false)}
                onConfirm={handleActivate}
            />
        </SafeAreaView>
    )
}

export default UsersPage;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: theme.colors.primary
    },
    container: {
        flex: 1,
        backgroundColor: theme.colors.background
    },
    hero: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 20,
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28
    },
    heroBlock: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingBottom: 18
    },
    heroText: {
        flex: 1,
        paddingRight: 16
    },
    greeting: {
        fontSize: 28,
        fontWeight: "700",
        color: theme.colors.white,
        marginBottom: 6
    },
    subtitle: {
        fontSize: 15,
        color: "rgba(255,255,255,0.85)"
    },
    heroIcon: {
        width: 56,
        height: 56,
        borderRadius: 18,
        backgroundColor: "rgba(255,255,255,0.15)",
        alignItems: "center",
        justifyContent: "center"
    },
    heroFooter: {
        flexDirection: "row",
        justifyContent: "space-between"
    },
    heroInfo: {
        color: "rgba(255,255,255,0.8)",
        fontSize: 13
    },
    topActions: {
        paddingHorizontal: 16,
        marginTop: 20
    },
    centerState: {
        padding: 24
    },
    stateText: {
        color: theme.colors.secondary
    },
    emptyState: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 32
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: "700",
        marginTop: 16,
        marginBottom: 8,
        color: theme.colors.text
    },
    emptyText: {
        textAlign: "center",
        color: theme.colors.secondary,
        lineHeight: 22
    }
});