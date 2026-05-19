import {
    Modal,
    Pressable,
    StyleSheet,
    Text,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../styles/theme";
import Button from "./ui/Button";

interface Props {
    open: boolean
    title: string
    description: string
    onConfirm: () => void
    onCancel: () => void
}

function ConfirmModal({
    open,
    title,
    description,
    onConfirm,
    onCancel
}: Props) {
    return (
        <Modal
            visible={open}
            transparent
            animationType="fade"
            statusBarTranslucent
        >
            <Pressable
                style={styles.backdrop}
                onPress={onCancel}
            >
                <SafeAreaView style={styles.container}>
                    <Pressable
                        style={styles.modal}
                        onPress={() => { }}
                    >
                        <View style={styles.iconWrapper}>
                            <Ionicons
                                name="alert-circle-outline"
                                size={30}
                                color={theme.colors.danger}
                            />
                        </View>

                        <Text style={styles.title}>
                            {title}
                        </Text>

                        <Text style={styles.description}>
                            {description}
                        </Text>

                        <View style={styles.actions}>
                            <Button
                                variant="secondary"
                                onPress={onCancel}
                            >
                                Cancelar
                            </Button>

                            <Button
                                variant="danger"
                                onPress={onConfirm}
                            >
                                Confirmar
                            </Button>
                        </View>
                    </Pressable>
                </SafeAreaView>
            </Pressable>
        </Modal>
    )
}

export default ConfirmModal;

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: "rgba(15,23,42,0.55)",
        justifyContent: "center",
        alignItems: "center",
        padding: theme.spacing.lg
    },
    container: {
        width: "100%",
        alignItems: "center",
        justifyContent: "center"
    },
    modal: {
        width: "100%",
        maxWidth: 380,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        padding: theme.spacing.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        alignItems: "center",
        ...theme.shadow.card
    },
    iconWrapper: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: "rgba(220,38,38,0.08)",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: theme.spacing.md
    },
    title: {
        fontSize: 22,
        fontWeight: "700",
        color: theme.colors.text,
        textAlign: "center",
        marginBottom: theme.spacing.sm
    },
    description: {
        fontSize: 15,
        lineHeight: 22,
        color: theme.colors.textMuted,
        textAlign: "center"
    },
    actions: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        gap: theme.spacing.sm,
        marginTop: theme.spacing.lg
    }
});