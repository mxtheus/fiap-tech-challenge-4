import { Alert } from "react-native";
import { setJSExceptionHandler } from "react-native-exception-handler";

setJSExceptionHandler((error, isFatal) => {
    console.error("Global JS Error:", error);

    if (isFatal) {
        Alert.alert(
            "Erro inesperado",
            "O aplicativo encontrou um erro crítico."
        );
    }
}, true);