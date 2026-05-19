import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import UserForm from "../components/users/UserForm";
import { getUserById, updateUserRequest } from "../services/user";
import { theme } from "../styles/theme";

function EditUserPage() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();

    const { id } = route.params;
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getUserById(id)
            .then(setUser)
            .finally(() => setLoading(false));
    }, [id]);

    async function handleSubmit(values: any) {
        const payload = { ...values };

        if (!payload.password?.trim()) {
            delete payload.password;
        }

        await updateUserRequest(id, payload);

        navigation.goBack();
    }

    if (loading) {
        return (
            <SafeAreaView style={styles.center}>
                <ActivityIndicator
                    size="large"
                    color={theme.colors.primary}
                />
            </SafeAreaView>
        )
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                style={styles.flex}
                behavior={
                    Platform.OS === "ios"
                        ? "padding"
                        : undefined
                }
            >
                <ScrollView
                    contentContainerStyle={styles.scroll}
                >
                    <View style={styles.hero}>
                        <View>
                            <Text style={styles.title}>
                                Editar Usuário
                            </Text>

                            <Text style={styles.subtitle}>
                                Atualize os dados do usuário
                            </Text>
                        </View>

                        <View style={styles.iconWrapper}>
                            <Ionicons
                                name="create-outline"
                                size={28}
                                color={theme.colors.white}
                            />
                        </View>
                    </View>

                    <View style={styles.card}>
                        <UserForm
                            isEdit
                            initialValues={{
                                name: user.name,
                                email: user.email,
                                password: "",
                                role: user.role
                            }}
                            onSubmit={handleSubmit}
                        />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

export default EditUserPage;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: theme.colors.primary
    },
    flex: {
        flex: 1
    },
    scroll: {
        padding: 20,
        paddingBottom: 120
    },
    hero: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 24
    },
    title: {
        fontSize: 30,
        fontWeight: "700",
        color: theme.colors.white,
        marginBottom: 6
    },
    subtitle: {
        fontSize: 15,
        color: "rgba(255,255,255,0.85)"
    },
    iconWrapper: {
        width: 62,
        height: 62,
        borderRadius: theme.radius.md,
        backgroundColor: "rgba(255,255,255,0.15)",
        alignItems: "center",
        justifyContent: "center"
    },
    card: {
        backgroundColor: theme.colors.white,
        borderRadius: theme.radius.lg,
        padding: 20,
        ...theme.shadow.card
    },
    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center"
    }
});