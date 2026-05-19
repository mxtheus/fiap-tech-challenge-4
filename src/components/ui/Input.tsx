import {
    StyleSheet,
    TextInput
} from "react-native";

import { theme } from "../../styles/theme";

type Props = { error?: boolean } & React.ComponentProps<typeof TextInput>;

function Input({ error, ...props }: Props) {
    return (
        <TextInput
            style={[
                styles.input,
                error && styles.error
            ]}
            {...props}
        />
    )
}

export default Input;

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 8,
        padding: 12
    },
    error: {
        borderColor: theme.colors.danger
    }
});