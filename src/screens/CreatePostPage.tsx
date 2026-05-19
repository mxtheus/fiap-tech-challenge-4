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
import PostForm from "../components/posts/PostForm";
import { useAuth } from "../context/AuthContext";
import { createPost } from "../services/posts";
import { theme } from "../styles/theme";

function CreatePostPage() {
    const navigation = useNavigation<any>();

    const { user } = useAuth();

    async function handleSubmit(values: {
        title: string
        content: string
        isDraft: boolean
    }) {
        await createPost(values);

        navigation.goBack();
    }

    return (
        <SafeAreaView
            style={styles.safeArea}
            edges={["top"]}
        >
            <KeyboardAvoidingView
                behavior={
                    Platform.OS === "ios"
                        ? "padding"
                        : undefined
                }
                style={styles.flex}
            >
                <ScrollView
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={styles.scroll}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.hero}>
                        <View>
                            <Text style={styles.title}>
                                Novo Post ✍️
                            </Text>

                            <Text style={styles.subtitle}>
                                Compartilhe conhecimento com seus alunos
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
                        <PostForm
                            initialValues={{
                                title: "",
                                content: "",
                                isDraft: true
                            }}
                            onSubmit={handleSubmit}
                            authorName={user?.name}
                        />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

export default CreatePostPage;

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