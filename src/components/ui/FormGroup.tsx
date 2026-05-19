import {
    StyleSheet,
    Text,
    View
} from "react-native";

import { theme } from "../../styles/theme";

type Props = {
    label: string
    error?: string
    children: React.ReactNode
};

function FormGroup({
    label,
    error,
    children
}: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>
                {label}
            </Text>

            {children}

            {!!error && (
                <Text style={styles.error}>
                    {error}
                </Text>
            )}
        </View>
    )
}

export default FormGroup;

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
        gap: 6
    },
    label: {
        fontSize: 14,
        fontWeight: "500"
    },
    error: {
        fontSize: 12,
        color: theme.colors.danger
    }
});