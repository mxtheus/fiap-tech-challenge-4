import {
    StyleSheet,
    Text,
    View
} from "react-native";

function StatusBadge({ isDraft }: { isDraft: boolean }) {
    return (
        <View
            style={[
                styles.badge,
                isDraft
                    ? styles.draft
                    : styles.published
            ]}
        >
            <Text
                style={[
                    styles.text,
                    isDraft
                        ? styles.draftText
                        : styles.publishedText
                ]}
            >
                {isDraft ? "Rascunho" : "Publicado"}
            </Text>
        </View>
    )
}

export default StatusBadge;

const styles = StyleSheet.create({
    badge: {
        alignSelf: "flex-start",
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 6
    },
    text: {
        fontSize: 12,
        fontWeight: "500"
    },
    published: {
        backgroundColor: "rgba(34,197,94,0.15)"
    },
    publishedText: {
        color: "#22c55e"
    },
    draft: {
        backgroundColor: "rgba(245,158,11,0.15)"
    },
    draftText: {
        color: "#f59e0b"
    }
});