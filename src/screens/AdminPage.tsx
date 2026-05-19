import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, {
    useState
} from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import ConfirmModal from "../components/ConfirmModal";
import PostCard from "../components/posts/PostCard";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import usePosts from "../hooks/usePosts";
import {
    deletePost
} from "../services/posts";
import { theme } from "../styles/theme";

function AdminPage() {
    const navigation = useNavigation<any>();

    const {
        posts,
        search,
        setSearch,
        loading,
        loadingMore,
        handleLoadMore,
        refreshPosts
    } = usePosts();
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [postToDelete, setPostToDelete] = useState<string | null>(null);

    function openDeleteModal(id: string) {
        setPostToDelete(id);
        setConfirmDelete(true);
    }

    async function handleDelete() {
        if (!postToDelete) {
            return;
        }
        await deletePost(postToDelete);
        setConfirmDelete(false);
        setPostToDelete(null);
        refreshPosts();
    }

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
                                Administração
                            </Text>

                            <Text style={styles.subtitle}>
                                Gerencie todos os posts do sistema
                            </Text>
                        </View>

                        <View style={styles.heroIcon}>
                            <Ionicons
                                name="settings-outline"
                                size={26}
                                color={theme.colors.white}
                            />
                        </View>
                    </View>
                </View>

                <View style={styles.searchWrapper}>
                    <Input
                        placeholder="Buscar posts..."
                        value={search}
                        onChangeText={text => setSearch(text)}
                    />
                </View>

                <View style={styles.topAction}>
                    <Button onPress={() => navigation.navigate("CreatePost")}>
                        + Novo Post
                    </Button>
                </View>

                {loading &&
                    posts.length === 0
                    && (
                        <View style={styles.centerState}>
                            <Text style={styles.stateText}>
                                Carregando posts...
                            </Text>
                        </View>
                    )}

                {!loading &&
                    posts.length === 0
                    && (
                        <View style={styles.emptyState}>
                            <Ionicons
                                name="document-text-outline"
                                size={56}
                                color={theme.colors.secondary}
                            />

                            <Text style={styles.emptyTitle}>
                                Nenhum post encontrado
                            </Text>

                            <Text style={styles.emptyText}>
                                Ajuste sua busca ou crie um novo post.
                            </Text>
                        </View>
                    )}

                {posts.length > 0
                    && (
                        <FlatList
                            data={posts}
                            keyExtractor={item => item._id}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={styles.list}
                            onEndReached={handleLoadMore}
                            onEndReachedThreshold={0.5}
                            ListFooterComponent={
                                loadingMore ? (
                                    <ActivityIndicator
                                        size="small"
                                        color={theme.colors.primary}
                                    />
                                ) : null
                            }
                            renderItem={({ item }) => (
                                <PostCard
                                    {...item}
                                    showStatus
                                    navigation={navigation}
                                    actions={
                                        <View style={styles.actions}>
                                            <Button
                                                size="sm"
                                                onPress={() => navigation.navigate("Post", { id: item._id })}
                                            >
                                                Ver
                                            </Button>

                                            <Button
                                                size="sm"
                                                variant="secondary"
                                                onPress={() => navigation.navigate("EditPost", { id: item._id })}
                                            >
                                                Editar
                                            </Button>

                                            <Button
                                                size="sm"
                                                variant="danger"
                                                onPress={() => openDeleteModal(item._id)}
                                            >
                                                Excluir
                                            </Button>
                                        </View>
                                    }
                                />
                            )}
                        />
                    )}

                <ConfirmModal
                    open={confirmDelete}
                    title="Excluir post"
                    description="Tem certeza?"
                    onCancel={() => setConfirmDelete(false)}
                    onConfirm={handleDelete}
                />
            </View>
        </SafeAreaView>
    )
}

export default AdminPage;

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
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28
    },
    heroBlock: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingBottom: 24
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
    searchWrapper: {
        paddingHorizontal: 16,
        marginTop: 20
    },
    topAction: {
        paddingHorizontal: 16,
        marginTop: 12,
        marginBottom: 8
    },
    list: {
        padding: 16,
        gap: 16,
        paddingBottom: 120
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
    },
    actions: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8
    }
});