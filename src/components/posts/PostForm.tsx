import { Alert, StyleSheet, Text, View } from "react-native";

import { Formik } from "formik";
import { useState } from "react";
import Markdown from "react-native-markdown-display";
import * as Yup from "yup";
import { theme } from "../../styles/theme";
import Button from "../ui/Button";
import FormGroup from "../ui/FormGroup";
import Input from "../ui/Input";
import Select from "../ui/Select";
import Textarea from "../ui/Textarea";
import UserBadge from "../users/UserBadge";

type Props = {
    initialValues: {
        title: string
        content: string
        isDraft: boolean
    }
    onSubmit: (
        values: Props["initialValues"]
    ) => Promise<void>
    isEdit?: boolean
    authorName?: string
};

const schema = Yup.object({
    title: Yup.string().required("Obrigatório"),
    content: Yup.string().required("Obrigatório")
});

function PostForm({
    initialValues,
    onSubmit,
    isEdit,
    authorName
}: Props) {
    const [serverError, setServerError] = useState("")

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={schema}
            enableReinitialize
            onSubmit={async (values, helpers) => {
                try {
                    setServerError("")
                    await onSubmit(values)
                } catch (err: any) {
                    setServerError(err?.message || "Erro inesperado")
                    Alert.alert(
                        "Erro",
                        err?.message ||
                        "Não foi possível publicar o post."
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
                <View style={{ gap: 16 }}>
                    <FormGroup label="Autor">
                        <UserBadge name={authorName} />
                    </FormGroup>

                    <FormGroup
                        label="Título"
                        error={touched.title && errors.title ? errors.title : undefined}>
                        <Input
                            value={values.title}
                            onChangeText={handleChange("title")}
                            onBlur={handleBlur("title")}
                            error={
                                !!touched.title &&
                                !!errors.title
                            }
                        />
                    </FormGroup>

                    <FormGroup
                        label="Conteúdo"
                        error={
                            touched.content && errors.content
                                ? errors.content
                                : undefined
                        }
                    >
                        <Textarea
                            value={values.content}
                            onChangeText={handleChange("content")}
                            onBlur={handleBlur("content")}
                            error={
                                !!touched.content &&
                                !!errors.content
                            }
                        />
                    </FormGroup>

                    <FormGroup label="Preview">
                        <View
                            style={{
                                borderWidth: 1,
                                borderColor: "#d1d5db",
                                borderRadius: 8,
                                padding: 16
                            }}
                        >
                            <Markdown>
                                {values.content || "Preview do conteúdo..."}
                            </Markdown>
                        </View>
                    </FormGroup>

                    <FormGroup label="Status">
                        <Select
                            selectedValue={
                                values.isDraft
                                    ? "draft"
                                    : "published"
                            }
                            onValueChange={value => setFieldValue("isDraft", value === "draft")}
                            options={[
                                {
                                    label: "Rascunho",
                                    value: "draft"
                                },
                                {
                                    label: "Publicado",
                                    value: "published"
                                }
                            ]}
                        />
                    </FormGroup>

                    {!!serverError && (
                        <Text style={styles.error}>
                            {serverError}
                        </Text>
                    )}

                    <Button onPress={() => handleSubmit()}>
                        {isSubmitting ? "Salvando..." : isEdit ? "Atualizar post" : "Criar post"}
                    </Button>
                </View>
            )}
        </Formik>
    )
}

export default PostForm;

const styles = StyleSheet.create({
    error: {
        color: theme.colors.danger,
        marginTop: 8
    }
});