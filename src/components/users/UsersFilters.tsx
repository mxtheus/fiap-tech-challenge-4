import {
    Pressable,
    StyleSheet,
    Text,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { UserRole } from "../../services/user";
import { theme } from "../../styles/theme";
import Input from "../ui/Input";

type Props = {
    search: string
    onSearchChange: (value: string) => void
    showFilters: boolean
    setShowFilters: (value: boolean) => void
    activeFiltersCount: number
    role: UserRole | ""
    setRole: (value: UserRole | "") => void
    isActive: boolean | undefined
    setIsActive: (
        value: boolean | undefined
    ) => void
    onClear: () => void
}

function UsersFilters({
    search,
    onSearchChange,
    showFilters,
    setShowFilters,
    activeFiltersCount,
    role,
    setRole,
    isActive,
    setIsActive,
    onClear
}: Props) {
    return (
        <View style={styles.searchSection}>
            <Input
                placeholder="Buscar por nome ou email..."
                value={search}
                onChangeText={onSearchChange}
            />

            <View style={styles.filtersContainer}>
                <Pressable
                    onPress={() => setShowFilters(!showFilters)}
                    style={styles.filtersHeader}
                >
                    <View style={styles.filtersHeaderLeft}>
                        <Ionicons
                            name="filter-outline"
                            size={18}
                            color={theme.colors.primary}
                        />

                        <Text style={styles.filtersTitle}>
                            Filtros avançados
                        </Text>

                        {activeFiltersCount > 0 && (
                            <View style={styles.filtersBadge}>
                                <Text style={styles.filtersBadgeText}>
                                    {activeFiltersCount}
                                </Text>
                            </View>
                        )}
                    </View>

                    <Ionicons
                        name={
                            showFilters
                                ? "chevron-up-outline"
                                : "chevron-down-outline"
                        }
                        size={20}
                        color={theme.colors.secondary}
                    />
                </Pressable>

                {showFilters && (
                    <View style={styles.filtersContent}>
                        <View style={styles.filterBlock}>
                            <Text style={styles.filterLabel}>
                                Perfil
                            </Text>

                            <View style={styles.chipsRow}>
                                <Chip
                                    active={role === ""}
                                    label="Todos"
                                    onPress={() => setRole("")}
                                />

                                <Chip
                                    active={role === "teacher"}
                                    label="Professores"
                                    onPress={() => setRole("teacher")}
                                />

                                <Chip
                                    active={role === "student"}
                                    label="Alunos"
                                    onPress={() => setRole("student")}
                                />
                            </View>
                        </View>

                        <View style={styles.filterBlock}>
                            <Text style={styles.filterLabel}>
                                Status
                            </Text>

                            <View style={styles.chipsRow}>
                                <Chip
                                    active={typeof isActive !== "boolean"}
                                    label="Todos"
                                    onPress={() => setIsActive(undefined)}
                                />

                                <Chip
                                    active={isActive === true}
                                    label="Ativos"
                                    onPress={() => setIsActive(true)}
                                />

                                <Chip
                                    active={isActive === false}
                                    label="Bloqueados"
                                    onPress={() => setIsActive(false)}
                                />
                            </View>
                        </View>

                        <Pressable
                            style={styles.clearButton}
                            onPress={onClear}
                        >
                            <Text style={styles.clearButtonText}>
                                Limpar filtros
                            </Text>
                        </Pressable>
                    </View>
                )}
            </View>
        </View>
    )
}

type ChipProps = {
    label: string
    active: boolean
    onPress: () => void
}

function Chip({
    label,
    active,
    onPress
}: ChipProps) {
    return (
        <Pressable
            style={[
                styles.chip,
                active && styles.chipActive
            ]}
            onPress={onPress}
        >
            <Text
                style={[
                    styles.chipText,
                    active &&
                    styles.chipTextActive
                ]}
            >
                {label}
            </Text>
        </Pressable>
    )
}

export default UsersFilters;

const styles = StyleSheet.create({
    searchSection: {
        paddingHorizontal: 16,
        marginTop: 12,
        gap: 12
    },
    filtersContainer: {
        backgroundColor: theme.colors.white,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: theme.colors.border,
        overflow: "hidden"
    },
    filtersHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingVertical: 14
    },
    filtersHeaderLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10
    },
    filtersTitle: {
        fontSize: 15,
        fontWeight: "600",
        color: theme.colors.text
    },
    filtersBadge: {
        minWidth: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: theme.colors.primary,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 6
    },
    filtersBadgeText: {
        color: theme.colors.white,
        fontWeight: "700",
        fontSize: 11
    },
    filtersContent: {
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
        padding: 16,
        gap: 18
    },
    filterBlock: {
        gap: 10
    },
    filterLabel: {
        fontSize: 14,
        fontWeight: "600",
        color: theme.colors.text
    },
    chipsRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10
    },
    chip: {
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 999,
        backgroundColor: theme.colors.background,
        borderWidth: 1,
        borderColor: theme.colors.border
    },
    chipActive: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary
    },
    chipText: {
        fontSize: 13,
        fontWeight: "600",
        color: theme.colors.secondary
    },
    chipTextActive: {
        color: theme.colors.white
    },
    clearButton: {
        alignSelf: "flex-start"
    },
    clearButtonText: {
        color: theme.colors.primary,
        fontWeight: "600"
    }
});