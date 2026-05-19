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
import PostForm from "../components/posts/PostForm";
import { getPostById, updatePost } from "../services/posts";
import { theme } from "../styles/theme";

function EditPostPage() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const { id } = route.params;

    const [loading, setLoading] = useState(true);
    const [post, setPost] = useState<any>(null);

    useEffect(() => {
        getPostById(id)
            .then(setPost)
            .finally(() => setLoading(false))
    }, [id])

    async function handleSubmit(values: {
        title: string
        content: string
        isDraft: boolean
    }) {
        await updatePost(id, values);
        navigation.goBack();
    }

    if (loading) {
        return (
            <SafeAreaView style={styles.center}>
                <ActivityIndicator
                    size="large"
                    color={theme.colors.primary}
                />
                <Text style={styles.stateText}>
                    Carregando post...
                </Text>
            </SafeAreaView>
        )
    }

    if (!post) {
        return (
            <SafeAreaView style={styles.center}>
                <Ionicons
                    name="alert-circle-outline"
                    size={52}
                    color={theme.colors.secondary}
                />
                <Text style={styles.notFound}>
                    Post não encontrado
                </Text>
            </SafeAreaView>
        )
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
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scroll}
                >
                    <View style={styles.hero}>
                        <View>
                            <Text style={styles.title}>
                                Editar Post ✏️
                            </Text>

                            <Text style={styles.subtitle}>
                                Atualize o conteúdo publicado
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
                                title: post.title,
                                content: post.content,
                                isDraft: post.isDraft
                            }}
                            onSubmit={handleSubmit}
                            isEdit
                            authorName={post.author?.name}
                        />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

export default EditPostPage;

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
        justifyContent: "center",
        gap: 14,
        backgroundColor: theme.colors.background
    },
    stateText: {
        color: "rgba(255,255,255,0.8)"
    },
    notFound: {
        fontSize: 18,
        fontWeight: "600",
        color: theme.colors.text
    }
});