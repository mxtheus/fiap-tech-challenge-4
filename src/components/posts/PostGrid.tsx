import {
    StyleSheet,
    View
} from "react-native";

type Props = {
    children: React.ReactNode
};

function PostGrid({ children }: Props) {
    return (
        <View style={styles.grid}>
            {children}
        </View>
    )
}

export default PostGrid;

const styles = StyleSheet.create({
    grid: {
        gap: 16
    }
});