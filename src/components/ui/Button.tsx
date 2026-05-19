import {
    Pressable,
    StyleSheet,
    Text
} from "react-native";

import { theme } from "../../styles/theme";

type Variant = "primary" | "secondary" | "danger";

type Size = "sm" | "md" | "lg";

type Props = {
    children: React.ReactNode
    onPress?: () => void
    disabled?: boolean
    variant?: Variant
    size?: Size
};

function Button({
    children,
    onPress,
    disabled,
    variant = "primary",
    size = "md"
}: Props) {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            style={[
                styles.button,
                styles[size],
                variant === "primary" &&
                styles.primary,
                variant === "secondary" &&
                styles.secondary,
                variant === "danger" &&
                styles.danger,
                disabled &&
                styles.disabled
            ]}
        >
            <Text style={styles.text}>
                {children}
            </Text>
        </Pressable>
    )
}

export default Button;

const styles = StyleSheet.create({
    button: {
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center"
    },
    text: {
        color: theme.colors.white,
        fontWeight: "500"
    },
    primary: {
        backgroundColor: theme.colors.primary
    },
    secondary: {
        backgroundColor: theme.colors.secondary
    },
    danger: {
        backgroundColor: theme.colors.danger
    },
    sm: {
        paddingVertical: 8,
        paddingHorizontal: 12
    },
    md: {
        paddingVertical: 10,
        paddingHorizontal: 16
    },
    lg: {
        paddingVertical: 14,
        paddingHorizontal: 20
    },
    disabled: {
        opacity: 0.5
    }
});