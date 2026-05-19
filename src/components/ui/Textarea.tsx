import {
    StyleSheet,
    TextInput
} from "react-native";

import { theme } from "../../styles/theme";

type Props = { error?: boolean } & React.ComponentProps<typeof TextInput>;

function Textarea({ error, ...props }: Props) {
    return (
        <TextInput
            multiline
            textAlignVertical="top"
            style={[
                styles.textarea,
                error && styles.error
            ]}
            {...props}
        />
    )
}

export default Textarea;

const styles = StyleSheet.create({
    textarea: {
        minHeight: 120,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 8,
        padding: 12
    },
    error: {
        borderColor: theme.colors.danger
    }
});