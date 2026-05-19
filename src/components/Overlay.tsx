import {
    StyleSheet,
    View
} from "react-native";

type Props = {
    children: React.ReactNode
};

function Overlay({ children }: Props) {
    return (
        <View style={styles.overlay}>
            {children}
        </View>
    )
}

export default Overlay;

const styles = StyleSheet.create({
    overlay: {
        position: "absolute",
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        backgroundColor: "rgba(0,0,0,0.4)",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 95
    }
});