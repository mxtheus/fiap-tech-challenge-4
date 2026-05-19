import {
    Pressable,
    StyleSheet,
    Text,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useMemo } from "react";
import { theme } from "../../styles/theme";
import StatusBadge from "../StatusBadge";
import UserBadge from "../users/UserBadge";

type Author = {
    _id: string
    name: string
};

type Props = {
    _id: string
    title: string
    content: string
    isDraft: boolean
    author?: Author
    createdAt: string
    showStatus?: boolean
    actions?: React.ReactNode
    navigation?: any
};

function PostCard({
    _id,
    title,
    content,
    isDraft,
    author,
    createdAt,
    showStatus,
    actions,
    navigation
}: Props) {
    const formattedDate = useMemo(() => {
        return new Date(createdAt).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })
    }, [createdAt]);

    return (
        <Pressable
            accessibilityRole="button"
            onPress={() => navigation?.navigate("Post", { id: _id })}
            style={({ pressed }) => [
                styles.card,
                pressed && {
                    opacity: 0.92,
                    transform: [
                        {
                            scale: 0.995
                        }
                    ]
                }
            ]}
        >
            <View style={styles.header}>
                <UserBadge
                    name={author?.name}
                    size="sm"
                />

                <View style={styles.dateWrapper}>
                    <Ionicons
                        name="time-outline"
                        size={14}
                        color={theme.colors.textMuted}
                    />

                    <Text style={styles.date}>
                        {formattedDate}
                    </Text>
                </View>
            </View>

            <Text
                style={styles.title}
                maxFontSizeMultiplier={1.6}
            >
                {title}
            </Text>

            <Text
                style={styles.description}
                numberOfLines={3}
                maxFontSizeMultiplier={1.8}
            >
                {content}
            </Text>

            <View style={styles.footer}>
                {showStatus && (
                    <StatusBadge isDraft={isDraft} />
                )}

                <Ionicons
                    name="chevron-forward"
                    size={18}
                    color={theme.colors.textMuted}
                />
            </View>

            {!!actions && (
                <View style={styles.actions}>
                    {actions}
                </View>
            )}
        </Pressable>
    )
}

export default PostCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: 20,
        padding: 18,
        borderWidth: 1,
        borderColor: theme.colors.border,
        gap: 14
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    dateWrapper: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4
    },
    date: {
        fontSize: 12,
        color: theme.colors.textMuted
    },
    title: {
        fontSize: 21,
        fontWeight: "700",
        color: theme.colors.text,
        lineHeight: 28
    },
    description: {
        fontSize: 15,
        lineHeight: 24,
        color: theme.colors.textMuted
    },
    footer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    actions: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
        marginTop: 6
    }
});