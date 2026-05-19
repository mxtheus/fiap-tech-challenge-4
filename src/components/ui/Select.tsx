import {
    StyleSheet,
    View
} from "react-native";

import { Picker } from "@react-native-picker/picker";
import { theme } from "../../styles/theme";

type Option = {
    label: string
    value: string
};

type Props = {
    selectedValue: string
    onValueChange: (value: string) => void
    options: Option[]
    error?: boolean
};

function Select({
    selectedValue,
    onValueChange,
    options,
    error
}: Props) {
    return (
        <View
            style={[
                styles.container,
                error && styles.error
            ]}
        >
            <Picker
                selectedValue={selectedValue}
                onValueChange={onValueChange}
            >
                {options.map(option => (
                    <Picker.Item
                        key={option.value}
                        label={option.label}
                        value={option.value}
                    />
                ))}
            </Picker>
        </View>
    )
}

export default Select;

const styles = StyleSheet.create({
    container: {
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 8,
        overflow: "hidden"
    },
    error: {
        borderColor: theme.colors.danger
    }
});