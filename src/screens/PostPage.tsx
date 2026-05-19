import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import Markdown from "react-native-markdown-display";
import { SafeAreaView } from "react-native-safe-area-context";
import ConfirmModal from "../components/ConfirmModal";
import StatusBadge from "../components/StatusBadge";
import Button from "../components/ui/Button";
import UserBadge from "../components/users/UserBadge";
import { useAuth } from "../context/AuthContext";
import { deletePost, getPostById, updatePost } from "../services/posts";
import { theme } from "../styles/theme";

function formatDate(date: string) {
    return new Date(date)
        .toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
}

function PostPage({ route, navigation }: any) {
    const { id } = route.params;

    const { user } = useAuth();

    const [post, setPost] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [confirmToggle, setConfirmToggle] = useState(false);

    useEffect(() => {
        getPostById(id)
            .then(setPost)
            .finally(() => setLoading(false));
    }, [id]);

    async function handleDelete() {
        await deletePost(id);

        navigation.goBack();
    }

    async function handleToggleDraft() {
        await updatePost(id, { ...post, isDraft: !post.isDraft });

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
                    name="document-text-outline"
                    size={54}
                    color={theme.colors.secondary}
                />

                <Text style={styles.notFound}>
                    Post não encontrado
                </Text>
            </SafeAreaView>
        )
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView
                contentContainerStyle={styles.container}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.hero}>
                    <View
                        style={styles.heroTop}
                    >
                        <UserBadge
                            name={post.author?.name}
                            size="sm"
                        />

                        <StatusBadge isDraft={post.isDraft} />
                    </View>

                    <Text
                        style={styles.title}
                        maxFontSizeMultiplier={1.8}
                    >
                        {post.title}
                    </Text>

                    <View
                        style={styles.dateWrapper}
                    >
                        <Ionicons
                            name="calendar-outline"
                            size={16}
                            color={theme.colors.textMuted}
                        />

                        <Text
                            style={styles.date}
                            maxFontSizeMultiplier={1.6}
                        >
                            {formatDate(post.createdAt)}
                        </Text>
                    </View>
                </View>

                {user?.role === "teacher"
                    && (
                        <View style={styles.teacherActions}>
                            <Button onPress={() => navigation.navigate("EditPost", { id })}>
                                Editar
                            </Button>

                            <Button
                                variant="secondary"
                                onPress={() => setConfirmToggle(true)}
                            >
                                {post.isDraft ? "Publicar" : "Mover para rascunho"}
                            </Button>

                            <Button
                                variant="danger"
                                onPress={() => setConfirmDelete(true)}
                            >
                                Excluir
                            </Button>
                        </View>
                    )}

                <View style={styles.card}>
                    <Markdown
                        style={{
                            body: {
                                color: theme.colors.text,
                                fontSize: 17,
                                lineHeight: 30
                            },
                            heading1: {
                                fontSize: 30,
                                lineHeight: 40,
                                fontWeight: "700",
                                marginBottom: 16,
                                marginTop: 12,
                                color: theme.colors.text
                            },
                            heading2: {
                                fontSize: 24,
                                lineHeight: 34,
                                fontWeight: "700",
                                marginBottom: 14,
                                marginTop: 10,
                                color: theme.colors.text
                            },
                            heading3: {
                                fontSize: 20,
                                lineHeight: 30,
                                fontWeight: "700",
                                marginBottom: 12,
                                marginTop: 8,
                                color: theme.colors.text
                            },
                            paragraph: {
                                marginBottom: 18
                            },
                            bullet_list: {
                                marginBottom: 18
                            },
                            ordered_list: {
                                marginBottom: 18
                            },
                            list_item: {
                                marginBottom: 8
                            },
                            blockquote: {
                                borderLeftWidth: 4,
                                borderLeftColor: theme.colors.primary,
                                paddingLeft: 14,
                                opacity: 0.9,
                                marginVertical: 18
                            },
                            code_inline: {
                                backgroundColor: "#eef2ff",
                                paddingHorizontal: 6,
                                paddingVertical: 2,
                                borderRadius: 6
                            },
                            code_block: {
                                backgroundColor: "#111827",
                                borderRadius: 14,
                                padding: 16,
                                marginVertical: 18
                            },
                            fence: {
                                backgroundColor: "#111827",
                                borderRadius: 14,
                                padding: 16,
                                marginVertical: 18,
                                color: "#fff"
                            }
                        }}
                    >
                        {post.content}
                    </Markdown>
                </View>

                <ConfirmModal
                    open={confirmDelete}
                    title="Excluir post"
                    description="Tem certeza que deseja excluir este post?"
                    onCancel={() => setConfirmDelete(false)}
                    onConfirm={handleDelete}
                />

                <ConfirmModal
                    open={confirmToggle}
                    title="Alterar status"
                    description={
                        post.isDraft
                            ? "Deseja publicar este post?"
                            : "Deseja mover este post para rascunho?"
                    }
                    onCancel={() => setConfirmToggle(false)}
                    onConfirm={handleToggleDraft}
                />
            </ScrollView>
        </SafeAreaView>
    )
}

export default PostPage;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: theme.colors.background
    },
    container: {
        padding: 20,
        paddingBottom: 120
    },
    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        backgroundColor: theme.colors.background
    },
    stateText: {
        color: theme.colors.textMuted,
        fontSize: 15
    },
    notFound: {
        fontSize: 20,
        fontWeight: "700",
        color: theme.colors.text
    },
    hero: {
        marginBottom: 22
    },
    heroTop: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 18
    },
    title: {
        fontSize: 34,
        lineHeight: 44,
        fontWeight: "700",
        color: theme.colors.text,
        marginBottom: 16
    },
    dateWrapper: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6
    },
    date: {
        color: theme.colors.textMuted,
        fontSize: 14
    },
    teacherActions: {
        gap: 12,
        marginBottom: 22
    },
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: 28,
        paddingHorizontal: 22,
        paddingVertical: 24,
        borderWidth: 1,
        borderColor: theme.colors.border
    }
});