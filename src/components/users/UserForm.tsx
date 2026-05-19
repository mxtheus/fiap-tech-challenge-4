import { Alert, StyleSheet, Text, View } from "react-native";

import { Formik } from "formik";
import { useState } from "react";
import * as Yup from "yup";
import { theme } from "../../styles/theme";
import Button from "../ui/Button";
import FormGroup from "../ui/FormGroup";
import Input from "../ui/Input";
import Select from "../ui/Select";

const schema = Yup.object({
    name: Yup.string().required("Obrigatório"),
    email: Yup.string().email("Email inválido").required("Obrigatório"),
    password: Yup.string().min(6, "Mínimo 6 caracteres")
});

function UserForm({
    initialValues,
    onSubmit,
    isEdit = false
}: any) {
    const [serverError, setServerError] = useState("");

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={schema}
            onSubmit={async (
                values,
                helpers
            ) => {
                try {
                    setServerError("")
                    await onSubmit(values)
                } catch (err: any) {
                    setServerError(
                        err?.message ||
                        "Erro inesperado"
                    )
                    Alert.alert(
                        "Erro",
                        err?.message ||
                        "Não foi possível atualizar os dados do usuário."
                    );
                } finally {
                    helpers.setSubmitting(false)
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
                isSubmitting,
                setFieldValue
            }) => (
                <View style={styles.container}>
                    <FormGroup
                        label="Nome"
                        error={
                            touched.name &&
                                typeof errors.name === "string"
                                ? errors.name
                                : undefined
                        }
                    >
                        <Input
                            value={values.name}
                            onChangeText={handleChange("name")}
                            onBlur={handleBlur("name")}
                        />
                    </FormGroup>

                    <FormGroup
                        label="Email"
                        error={
                            touched.email &&
                                typeof errors.email === "string"
                                ? errors.email
                                : undefined
                        }
                    >
                        <Input
                            value={values.email}
                            onChangeText={handleChange("email")}
                            onBlur={handleBlur("email")}
                            autoCapitalize="none"
                            keyboardType="email-address"
                        />
                    </FormGroup>

                    <FormGroup
                        label="Perfil"
                        error={
                            touched.role &&
                                typeof errors.role === "string"
                                ? errors.role
                                : undefined
                        }
                    >
                        <Select
                            selectedValue={values.role}
                            onValueChange={value => setFieldValue("role", value)}
                            options={[
                                {
                                    label: "Professor",
                                    value: "teacher"
                                },
                                {
                                    label: "Aluno",
                                    value: "student"
                                }
                            ]}
                        />
                    </FormGroup>

                    <FormGroup
                        label={
                            isEdit
                                ? "Nova senha (opcional)"
                                : "Senha"
                        }
                        error={
                            touched.password &&
                                typeof errors.password === "string"
                                ? errors.password
                                : undefined
                        }
                    >
                        <Input
                            value={values.password}
                            onChangeText={handleChange("password")}
                            onBlur={handleBlur("password")}
                            secureTextEntry
                        />
                    </FormGroup>

                    {!!serverError && (
                        <Text style={styles.error}>
                            {serverError}
                        </Text>
                    )}

                    <Button
                        onPress={() => handleSubmit()}
                        disabled={isSubmitting}
                    >
                        {isEdit
                            ? "Salvar alterações"
                            : "Criar usuário"}
                    </Button>
                </View>
            )}
        </Formik>
    )
}

export default UserForm;

const styles = StyleSheet.create({
    container: {
        gap: 18
    },
    error: {
        color: theme.colors.danger,
        marginTop: 8
    }
});