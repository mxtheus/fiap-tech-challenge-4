import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { Formik } from "formik";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Yup from "yup";
import Button from "../components/ui/Button";
import FormGroup from "../components/ui/FormGroup";
import Input from "../components/ui/Input";
import { registerRequest } from "../services/user";
import { theme } from "../styles/theme";

const schema = Yup.object({
    name: Yup.string()
        .required("Obrigatório"),
    email: Yup.string()
        .email("Email inválido")
        .required("Obrigatório"),
    password: Yup.string()
        .min(6, "Mínimo 6 caracteres")
        .required("Obrigatório"),
    confirmPassword:
        Yup.string()
            .oneOf([Yup.ref("password")], "As senhas não coincidem")
            .required("Obrigatório")
});

function RegisterPage({ navigation }: any) {
    const [serverError, setServerError] = useState("");

    const [success, setSuccess] = useState(false);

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
                <ScrollView
                    contentContainerStyle={styles.scroll}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <Pressable
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <Text style={styles.backText}>
                            ← Voltar para login
                        </Text>
                    </Pressable>

                    <View style={styles.hero}>
                        <View style={styles.logo}>
                            <Ionicons
                                name="person-add"
                                size={40}
                                color={theme.colors.white}
                            />
                        </View>

                        <Text style={styles.appName}>
                            Criar Conta
                        </Text>

                        <Text style={styles.subtitle}>
                            Comece sua jornada de aprendizado
                        </Text>
                    </View>

                    <View style={styles.card}>
                        <Formik
                            initialValues={{
                                name: "",
                                email: "",
                                password: "",
                                confirmPassword: ""
                            }}
                            validationSchema={schema}
                            onSubmit={async (values, { setSubmitting }) => {
                                setServerError("");
                                setSuccess(false);

                                try {
                                    const { confirmPassword, ...payload } = values;

                                    await registerRequest(payload);

                                    setSuccess(true);

                                    setTimeout(() => {
                                        navigation.goBack();
                                    }, 1000);
                                } catch (err: any) {
                                    setServerError(err.message);
                                    Alert.alert(
                                        "Erro",
                                        err?.message ||
                                        "Não foi possível registrar um novo usuário."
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
                                        label="Nome"
                                        error={
                                            touched.name && errors.name
                                                ? errors.name
                                                : undefined
                                        }
                                    >
                                        <Input
                                            value={values.name}
                                            onChangeText={handleChange("name")}
                                            onBlur={handleBlur("name")}
                                            error={
                                                !!touched.name &&
                                                !!errors.name
                                            }
                                        />
                                    </FormGroup>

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

                                    <FormGroup
                                        label="Confirmar senha"
                                        error={
                                            touched.confirmPassword && errors.confirmPassword
                                                ? errors.confirmPassword
                                                : undefined
                                        }
                                    >
                                        <Input
                                            value={values.confirmPassword}
                                            onChangeText={handleChange("confirmPassword")}
                                            onBlur={handleBlur("confirmPassword")}
                                            secureTextEntry
                                            error={
                                                !!touched.confirmPassword &&
                                                !!errors.confirmPassword
                                            }
                                        />
                                    </FormGroup>

                                    {!!serverError && (
                                        <Text style={styles.error}>
                                            {serverError}
                                        </Text>
                                    )}

                                    {!!success && (
                                        <Text style={styles.success}>
                                            Conta criada com sucesso!
                                        </Text>
                                    )}

                                    <View
                                        style={styles.buttons}
                                    >
                                        <Button
                                            onPress={() => handleSubmit()}
                                            disabled={isSubmitting}
                                        >
                                            {
                                                isSubmitting
                                                    ? "Criando..."
                                                    : "Criar conta"
                                            }
                                        </Button>
                                    </View>
                                </>
                            )}
                        </Formik>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

export default RegisterPage;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: theme.colors.primary
    },
    flex: {
        flex: 1
    },
    scroll: {
        padding: 24,
        paddingBottom: 40
    },
    backButton: {
        marginBottom: 12
    },
    backText: {
        color: theme.colors.white,
        fontSize: 14,
        fontWeight: "600"
    },
    hero: {
        alignItems: "center",
        marginBottom: 32,
        marginTop: 12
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
        fontSize: 30,
        fontWeight: "700",
        color: theme.colors.white,
        marginBottom: 8
    },
    subtitle: {
        fontSize: 15,
        color: "rgba(255,255,255,0.85)",
        textAlign: "center",
        paddingHorizontal: 20
    },
    card: {
        backgroundColor: theme.colors.white,
        borderRadius: 28,
        padding: 24
    },
    error: {
        color: theme.colors.danger,
        marginTop: 8
    },
    success: {
        color: theme.colors.success,
        marginTop: 8
    },
    buttons: {
        marginTop: 24,
        gap: 12
    }
});