import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import React, {
    useMemo
} from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import PostCard from "../components/posts/PostCard";
import Input from "../components/ui/Input";
import { useAuth } from "../context/AuthContext";
import usePosts from "../hooks/usePosts";
import { theme } from "../styles/theme";

function HomePage({ navigation }: any) {
    const { user } = useAuth();
    const {
        posts,
        search,
        setSearch,
        loading,
        loadingMore,
        handleLoadMore
    } = usePosts();

    const greeting = useMemo(() => {
        if (!user?.name) {
            return "Olá 👋";
        }
        return `Olá, ${user.name.split(" ")[0]} 👋`;
    }, [user]);

    return (
        <SafeAreaView
            style={styles.safeArea}
            edges={["top"]}
        >
            <View style={styles.container}>
                <View style={styles.hero}>
                    <View style={styles.heroText}>
                        <Text style={styles.greeting}>
                            {greeting}
                        </Text>

                        <Text style={styles.subtitle}>
                            Explore os posts mais recentes
                        </Text>
                    </View>

                    <View style={styles.heroIcon}>
                        <Ionicons
                            name="book-outline"
                            size={26}
                            color={theme.colors.white}
                        />
                    </View>
                </View>

                <View style={styles.searchWrapper}>
                    <Input
                        placeholder="Buscar posts..."
                        value={search}
                        onChangeText={text => setSearch(text)}
                    />
                </View>

                {loading && posts.length === 0 && (
                    <View style={styles.centerState}>
                        <Text style={styles.stateText}>
                            Carregando posts...
                        </Text>
                    </View>
                )}

                {!loading &&
                    posts.length === 0 && (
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
                                Tente buscar outro termo...
                            </Text>
                        </View>
                    )}

                {posts.length > 0 && (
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
                                showStatus={user?.role === "teacher"}
                                navigation={navigation}
                            />
                        )}
                    />
                )}
            </View>
        </SafeAreaView>
    )
}

export default HomePage;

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
        paddingBottom: 24,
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
        marginTop: 20,
        marginBottom: 4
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
    }
});