import {
    StyleSheet,
    Text,
    View
} from "react-native";

import { theme } from "../../styles/theme";

type Size = "sm" | "md" | "lg";

type Props = {
    name?: string
    size?: Size
};

const sizeMap = {
    sm: {
        avatar: 26,
        text: 12,
        gap: 6
    },
    md: {
        avatar: 32,
        text: 14,
        gap: 8
    },
    lg: {
        avatar: 42,
        text: 16,
        gap: 10
    }
};

function UserBadge({
    name,
    size = "md"
}: Props) {
    const sizes = sizeMap[size];

    return (
        <View style={[styles.container, { gap: sizes.gap }]}>
            <View
                style={[
                    styles.avatar,
                    {
                        width: sizes.avatar,
                        height: sizes.avatar,
                        borderRadius: sizes.avatar / 2
                    }
                ]}
            >
                <Text
                    style={[
                        styles.avatarText,
                        { fontSize: sizes.text }
                    ]}
                >
                    {name?.[0]?.toUpperCase() || "?"}
                </Text>
            </View>

            <Text
                numberOfLines={1}
                style={[
                    styles.name,
                    { fontSize: sizes.text }
                ]}
            >
                {name || "Usuário desconhecido"}
            </Text>
        </View>
    )
}

export default UserBadge;

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center"
    },
    avatar: {
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme.colors.primary
    },
    avatarText: {
        color: theme.colors.white,
        fontWeight: "700"
    },
    name: {
        color: theme.colors.text,
        fontWeight: "500",
        flexShrink: 1
    }
});