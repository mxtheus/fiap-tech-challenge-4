import {
    Alert,
    KeyboardAvoidingView,
    Platform,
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
import { resetPasswordRequest } from "../services/user";
import { theme } from "../styles/theme";

const schema = Yup.object({
    currentPassword: Yup.string().required("Obrigatório"),
    newPassword: Yup.string()
        .min(6, "Mínimo 6 caracteres")
        .required("Obrigatório"),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("newPassword")], "As senhas não coincidem")
        .required("Obrigatório")
});

function ChangePasswordPage({ navigation }: any) {
    const [serverError, setServerError] = useState("");
    const [success, setSuccess] = useState(false);

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                style={styles.flex}
                behavior={
                    Platform.OS === "ios"
                        ? "padding"
                        : undefined
                }
            >
                <ScrollView
                    contentContainerStyle={styles.scroll}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.hero}>
                        <View style={styles.heroText}>
                            <Text style={styles.title}>
                                Alterar Senha
                            </Text>

                            <Text style={styles.subtitle}>
                                Atualize sua senha para manter sua conta segura
                            </Text>
                        </View>

                        <View style={styles.heroIcon}>
                            <Ionicons
                                name="lock-closed-outline"
                                size={28}
                                color={theme.colors.white}
                            />
                        </View>
                    </View>

                    <View style={styles.card}>
                        <Formik
                            initialValues={{
                                currentPassword: "",
                                newPassword: "",
                                confirmPassword: ""
                            }}
                            validationSchema={schema}
                            onSubmit={async (
                                values,
                                {
                                    setSubmitting,
                                    resetForm
                                }
                            ) => {
                                setServerError("");
                                setSuccess(false);

                                try {
                                    await resetPasswordRequest(
                                        {
                                            currentPassword: values.currentPassword,
                                            newPassword: values.newPassword
                                        }
                                    );

                                    setSuccess(true);

                                    resetForm();

                                    setTimeout(() => { navigation.goBack() }, 1200);
                                } catch (err: any) {
                                    setServerError(err.message);
                                    Alert.alert(
                                        "Erro",
                                        err?.message ||
                                        "Não foi possível alterar a senha."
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
                                        label="Senha atual"
                                        error={
                                            touched.currentPassword && errors.currentPassword
                                                ? errors.currentPassword
                                                : undefined
                                        }
                                    >
                                        <Input
                                            secureTextEntry
                                            value={values.currentPassword}
                                            onChangeText={handleChange("currentPassword")}
                                            onBlur={handleBlur("currentPassword")}
                                            error={
                                                !!touched.currentPassword &&
                                                !!errors.currentPassword
                                            }
                                        />
                                    </FormGroup>

                                    <FormGroup
                                        label="Nova senha"
                                        error={
                                            touched.newPassword && errors.newPassword
                                                ? errors.newPassword
                                                : undefined
                                        }
                                    >
                                        <Input
                                            secureTextEntry
                                            value={values.newPassword}
                                            onChangeText={handleChange("newPassword")}
                                            onBlur={handleBlur("newPassword")}
                                            error={
                                                !!touched.newPassword &&
                                                !!errors.newPassword
                                            }
                                        />
                                    </FormGroup>

                                    <FormGroup
                                        label="Confirmar nova senha"
                                        error={
                                            touched.confirmPassword && errors.confirmPassword
                                                ? errors.confirmPassword
                                                : undefined
                                        }
                                    >
                                        <Input
                                            secureTextEntry
                                            value={values.confirmPassword}
                                            onChangeText={handleChange("confirmPassword")}
                                            onBlur={handleBlur("confirmPassword")}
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
                                            Senha alterada com sucesso!
                                        </Text>
                                    )}

                                    <View style={styles.actions}>
                                        <Button
                                            onPress={() => handleSubmit()}
                                            disabled={isSubmitting}
                                        >
                                            {isSubmitting
                                                ? "Salvando..."
                                                : "Salvar nova senha"}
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

export default ChangePasswordPage;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: theme.colors.primary
    },
    flex: {
        flex: 1
    },
    scroll: {
        padding: 20,
        paddingBottom: 120
    },
    hero: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 24
    },
    heroText: {
        flex: 1,
        paddingRight: 16
    },
    title: {
        fontSize: 30,
        fontWeight: "700",
        color: theme.colors.white,
        marginBottom: 6
    },
    subtitle: {
        fontSize: 15,
        color: "rgba(255,255,255,0.85)"
    },
    heroIcon: {
        width: 62,
        height: 62,
        borderRadius: theme.radius.md,
        backgroundColor: "rgba(255,255,255,0.15)",
        alignItems: "center",
        justifyContent: "center"
    },
    card: {
        backgroundColor: theme.colors.white,
        borderRadius: theme.radius.lg,
        padding: 22,
        gap: 18,
        ...theme.shadow.card
    },
    error: {
        color: theme.colors.danger,
        marginTop: 4
    },
    success: {
        color: theme.colors.success,
        marginTop: 4
    },
    actions: {
        marginTop: 10
    }
});