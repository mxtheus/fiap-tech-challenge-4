import {
    StyleSheet,
    Text,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../components/ui/Button";
import UserBadge from "../components/users/UserBadge";
import { useAuth } from "../context/AuthContext";
import { theme } from "../styles/theme";

function ProfilePage() {
    const navigation = useNavigation<any>();

    const { user, logout } = useAuth();

    async function handleLogout() {
        await logout();
    }

    return (
        <SafeAreaView
            style={styles.safeArea}
            edges={["top"]}
        >
            <View style={styles.container}>
                <View style={styles.hero}>
                    <View style={styles.heroText}>
                        <Text style={styles.title}>
                            Meu Perfil
                        </Text>

                        <Text style={styles.subtitle}>
                            Gerencie sua conta e preferências
                        </Text>
                    </View>

                    <View style={styles.heroIcon}>
                        <Ionicons
                            name="person-outline"
                            size={28}
                            color={theme.colors.white}
                        />
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.userHeader}>
                        <UserBadge
                            name={user?.name}
                            size="lg"
                        />
                    </View>

                    <View style={styles.infoBlock}>
                        <Text style={styles.label}>
                            Email
                        </Text>

                        <Text style={styles.value}>
                            {user?.email}
                        </Text>
                    </View>

                    <View style={styles.infoBlock}>
                        <Text style={styles.label}>
                            Perfil
                        </Text>

                        <View style={styles.roleBadge}>
                            <Text style={styles.roleText}>
                                {user?.role ===
                                    "teacher"
                                    ? "Professor"
                                    : "Aluno"}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.actions}>
                        <Button
                            onPress={() => navigation.navigate("ChangePassword")}
                            key="changePassword"
                        >
                            Alterar senha
                        </Button>

                        <Button
                            variant="danger"
                            onPress={handleLogout}
                            key="logout"
                        >
                            Sair da conta
                        </Button>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    )
}

export default ProfilePage;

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
        paddingBottom: 28,
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    heroText: {
        flex: 1,
        paddingRight: 16
    },
    title: {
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
        width: 58,
        height: 58,
        borderRadius: 18,
        backgroundColor: "rgba(255,255,255,0.15)",
        alignItems: "center",
        justifyContent: "center"
    },
    card: {
        margin: 20,
        backgroundColor: theme.colors.surface,
        borderRadius: 28,
        padding: 22,
        borderWidth: 1,
        borderColor: theme.colors.border,
        gap: 22,
        ...theme.shadow.card
    },
    userHeader: {
        marginBottom: 4
    },
    infoBlock: {
        gap: 8
    },
    label: {
        fontSize: 13,
        fontWeight: "600",
        color: theme.colors.textMuted,
        textTransform: "uppercase",
        letterSpacing: 0.6
    },
    value: {
        fontSize: 16,
        color: theme.colors.text
    },
    roleBadge: {
        alignSelf: "flex-start",
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 999,
        backgroundColor: theme.colors.primary
    },
    roleText: {
        color: theme.colors.white,
        fontWeight: "600"
    },
    actions: {
        marginTop: 8,
        gap: 12
    }
});