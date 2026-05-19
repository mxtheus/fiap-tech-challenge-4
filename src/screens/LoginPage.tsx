import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Formik } from "formik";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Yup from "yup";
import Button from "../components/ui/Button";
import FormGroup from "../components/ui/FormGroup";
import Input from "../components/ui/Input";
import { useAuth } from "../context/AuthContext";
import { theme } from "../styles/theme";

const schema = Yup.object({
    email: Yup.string()
        .email("Email inválido")
        .required("Obrigatório"),
    password: Yup.string()
        .required("Obrigatório")
});

function LoginPage() {
    const navigation = useNavigation<any>();

    const [serverError, setServerError] = useState("");

    const { login } = useAuth();

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                behavior={
                    Platform.OS === "ios"
                        ? "padding"
                        : undefined
                }
                style={styles.flex}
            >
                <View style={styles.container}>
                    <View style={styles.hero}>
                        <View style={styles.logo}>
                            <Ionicons
                                name="school-outline"
                                size={42}
                                color={theme.colors.white}
                            />
                        </View>

                        <Text style={styles.appName}>
                            Blog Educacional
                        </Text>

                        <Text style={styles.subtitle}>
                            Seu espaço para aprender
                        </Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.title}>
                            Entrar
                        </Text>

                        <Formik
                            initialValues={{
                                email: "",
                                password: ""
                            }}
                            validationSchema={schema}
                            onSubmit={async (values, { setSubmitting }) => {
                                setServerError("");

                                try {
                                    await login(values);
                                    navigation.navigate("Main", { screen: "Home" });
                                } catch (err: any) {
                                    setServerError(err.message);
                                    Alert.alert(
                                        "Erro",
                                        err?.message ||
                                        "Não foi possível logar."
                                    );
                                } finally {
                                    setSubmitting(false);
                                }
                            }}
                        >
                            {({
                                values,
                                errors,
                                touched,
                                handleChange,
                                handleBlur,
                                handleSubmit,
                                isSubmitting
                            }) => (
                                <>
                                    <FormGroup
                                        label="Email"
                                        error={
                                            touched.email && errors.email
                                                ? errors.email
                                                : undefined
                                        }
                                    >
                                        <Input
                                            value={values.email}
                                            onChangeText={handleChange("email")}
                                            onBlur={handleBlur("email")}
                                            keyboardType="email-address"
                                            autoCapitalize="none"
                                            error={
                                                !!touched.email &&
                                                !!errors.email
                                            }
                                        />
                                    </FormGroup>

                                    <FormGroup
                                        label="Senha"
                                        error={
                                            touched.password && errors.password
                                                ? errors.password
                                                : undefined
                                        }
                                    >
                                        <Input
                                            value={values.password}
                                            onChangeText={handleChange("password")}
                                            onBlur={handleBlur("password")}
                                            secureTextEntry
                                            error={
                                                !!touched.password &&
                                                !!errors.password
                                            }
                                        />
                                    </FormGroup>

                                    {!!serverError && (
                                        <Text style={styles.error}>
                                            {serverError}
                                        </Text>
                                    )}

                                    <View style={styles.buttonWrapper}>
                                        <Button
                                            disabled={isSubmitting}
                                            onPress={() => handleSubmit()}
                                        >
                                            {
                                                isSubmitting
                                                    ? "Entrando..."
                                                    : "Entrar"
                                            }
                                        </Button>

                                        <Button
                                            variant="secondary"
                                            onPress={() => navigation.navigate("Register")}
                                        >
                                            Criar conta
                                        </Button>
                                    </View>
                                </>
                            )}
                        </Formik>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

export default LoginPage;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: theme.colors.primary
    },
    flex: {
        flex: 1
    },
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 24
    },
    hero: {
        alignItems: "center",
        marginBottom: 32
    },
    logo: {
        width: 82,
        height: 82,
        borderRadius: 24,
        backgroundColor: "rgba(255,255,255,0.15)",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 16
    },
    appName: {
        fontSize: 32,
        fontWeight: "700",
        color: theme.colors.white,
        marginBottom: 8
    },
    subtitle: {
        fontSize: 15,
        color: "rgba(255,255,255,0.8)"
    },
    card: {
        backgroundColor: theme.colors.white,
        borderRadius: 24,
        padding: 24
    },
    title: {
        fontSize: 24,
        fontWeight: "700",
        marginBottom: 24,
        color: theme.colors.text
    },
    error: {
        color: theme.colors.danger,
        marginTop: 8
    },
    buttonWrapper: {
        marginTop: 24,
        gap: 12
    }
});