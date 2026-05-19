import {
    StyleSheet,
    Text,
    View
} from "react-native";

import React from "react";

type Props = {
    children: React.ReactNode
};

type State = {
    hasError: boolean
};

class ErrorBoundary extends React.Component<Props, State> {
    constructor(props: Props) {
        super(props);

        this.state = {
            hasError: false
        };
    }

    static getDerivedStateFromError() {
        return {
            hasError: true
        };
    }

    componentDidCatch(error: Error) {
        console.error("ErrorBoundary:", error);
    }

    render() {
        if (this.state.hasError) {
            return (
                <View style={styles.container}>
                    <Text style={styles.title}>
                        Algo deu errado
                    </Text>

                    <Text style={styles.text}>
                        Reinicie o aplicativo.
                    </Text>
                </View>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24
    },
    title: {
        fontSize: 22,
        fontWeight: "700",
        marginBottom: 8
    },
    text: {
        textAlign: "center"
    }
});