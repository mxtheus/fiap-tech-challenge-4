import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import UserForm from "../components/users/UserForm";
import { createUserAsTeacherRequest } from "../services/user";
import { theme } from "../styles/theme";

function CreateUserPage() {
    const navigation = useNavigation<any>();

    async function handleSubmit(values: any) {
        await createUserAsTeacherRequest(values);

        navigation.goBack();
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
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.hero}>
                        <View>
                            <Text style={styles.title}>
                                Novo Usuário 👤
                            </Text>

                            <Text style={styles.subtitle}>
                                Crie professores e alunos
                            </Text>
                        </View>

                        <View style={styles.iconWrapper}>
                            <Ionicons
                                name="people-outline"
                                size={28}
                                color={theme.colors.white}
                            />
                        </View>
                    </View>

                    <View style={styles.card}>
                        <UserForm
                            initialValues={{
                                name: "",
                                email: "",
                                password: "",
                                role: "student"
                            }}
                            onSubmit={handleSubmit}
                        />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

export default CreateUserPage;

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
    }
});