import {
    StyleSheet,
    Text,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { theme } from "../../styles/theme";
import UserBadge from "./UserBadge";

function UserCard({
    user,
    actions
}: any) {
    return (
        <View style={styles.card}>
            <View style={styles.top}>
                <UserBadge name={user.name} size="md" />

                <View
                    style={[
                        styles.status,
                        {
                            backgroundColor: user.isActive
                                ? theme.colors.success
                                : theme.colors.danger
                        }
                    ]}
                >
                    <Text style={styles.statusText}>
                        {user.isActive ? "Ativo" : "Bloqueado"}
                    </Text>
                </View>
            </View>

            <Text style={styles.email}>
                {user.email}
            </Text>

            <View style={styles.roleRow}>
                <Ionicons
                    name="school-outline"
                    size={16}
                    color={theme.colors.textMuted}
                />

                <Text style={styles.role}>
                    {user.role === "teacher"
                        ? "Professor"
                        : "Aluno"}
                </Text>
            </View>

            {!!actions && (
                <View style={styles.actions}>
                    {actions}
                </View>
            )}
        </View>
    )
}

export default UserCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: 20,
        padding: 18,
        borderWidth: 1,
        borderColor: theme.colors.border,
        gap: 14
    },
    top: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    email: {
        color: theme.colors.textMuted
    },
    roleRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6
    },
    role: {
        color: theme.colors.text
    },
    status: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 999
    },
    statusText: {
        color: theme.colors.white,
        fontSize: 12,
        fontWeight: "700"
    },
    actions: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8
    }
});