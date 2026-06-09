import { create } from "zustand";
import { persist } from "zustand/middleware";

export type themeState = {
    theme: 'yellow-theme' | 'blue-theme'
}

export type themeActions = {
    changeTheme: () => void
}

export const useThemeStore = create<themeState & themeActions>()(persist((set) => ({

    theme: 'yellow-theme',
    changeTheme: () => set((state: themeState) => ({ theme: state.theme === 'yellow-theme' ? 'blue-theme' : 'yellow-theme' }))
}),
    {
        name: 'theme-store'
    }
))

export type fieldTypes = "Text" | "Email" | 'Password' | 'TextArea' | 'Date' | 'DateTime' | 'Dropdown' | 'Checkbox' | 'Radio' | 'Toggle'

export type fieldType = {
    id: string
    fieldType: fieldTypes,
    fieldLabel: string | null,
    fieldName: string | null,
    fieldPlaceholder: string | null,
    fieldDefaultValue: string | null,
    fieldRequired: boolean
    fieldValidationRegex: string | null   
    fieldOptions: string[]                 
}

export type currentFormState = {

    formId: string,
    formName: string,
    fields: fieldType[]
}
export type currentFormActions = {
    updateFormName: (name: string) => void,
    addField: (field: fieldType) => void,
    updateField: (id: string, updatedField: Partial<fieldType>) => void,
    removeField: (id: string) => void,
    resetForm: () => void,
    loadForm: (formId: string, formName: string, fields: fieldType[]) => void
}
export const useCurrentFormStore = create<currentFormState & currentFormActions>()(persist((set) => ({
    formId: 'abc',
    formName: "new form",
    fields: [
        {
            id: 'a',
            fieldType: 'Text',
            fieldRequired: true,
            fieldLabel: 'Default Field',
            fieldPlaceholder: 'Some blank text',
            fieldDefaultValue: 'Some blank text',
            fieldName: 'defaultTextField',
            fieldValidationRegex: null,
            fieldOptions: []
        },
    ],
    updateFormName: (name: string) => set(() => ({
        formName: name
    })),
    addField: (field: fieldType) => set((state) => ({
        fields: [...state.fields, field]
    })),
    updateField: (id: string, updatedField: Partial<fieldType>) => set((state) => ({
        fields: state.fields.map((field) => field.id === id ? { ...field, ...updatedField } : field)
    })),
    removeField: (id: string) => set((state) => ({
        fields: state.fields.filter((field) => field.id !== id)
    })),
    resetForm: () => set(() => ({
        formId: crypto.randomUUID(),
        formName: 'new form',
        fields: []
    })),
    loadForm: (formId: string, formName: string, fields: fieldType[]) => set(() => ({
        formId,
        formName,
        fields
    }))
}), {
    name: 'current-form-store'
}
))



// FORM STORE WHICH ACTS AS A DATABASE
export type formVersion = {
    version: number
    fields: fieldType[]
    createdAt: string
}

export type savedForm = {
    formId: string,
    formName: string
    currentVersion: number
    versions: formVersion[]
}
export type formsState = {

    forms: savedForm[]
}
export type formsActions = {
    addForm: (form: savedForm) => void
    updateForm: (id: string, snapshot: {
        formName: string
        fields: fieldType[]
    }) => void
    deleteForm: (id: string) => void
    getForm: (id: string) => savedForm | undefined
}

export const useFormsStore = create<formsState & formsActions>()(persist((set, get) => ({
    forms: [],
    addForm: (form: savedForm) =>
        set((state) => ({
            forms: [...state.forms, form]
        })),
    deleteForm: (id: string) =>
        set((state) => ({
            forms: state.forms.filter(
                (form) => form.formId !== id
            )
        })),
    updateForm: (id, snapshot) =>
        set((state) => ({
            forms: state.forms.map((form) => {
                if (form.formId !== id) return form

                const newVersion: formVersion = {
                    version: form.currentVersion + 1,
                    fields: snapshot.fields,
                    createdAt: new Date().toISOString(),
                }

                return {
                    ...form,
                    formName: snapshot.formName,
                    currentVersion: form.currentVersion + 1,
                    versions: [...form.versions, newVersion],
                }
            }),
        })),
    getForm: (id: string) =>
        get().forms.find(
            (form) => form.formId === id
        ),
}),
    {
        name: 'forms-store'
    }
))


// RESPONSES STORE — stores submitted + draft form data
export type responseStatus = 'submitted' | 'draft'

export type formResponse = {
    responseId: string
    formId: string
    formName: string
    formVersion: number
    status: responseStatus
    data: Record<string, string | boolean | string[]>   // fieldName -> value
    submittedAt: string
}

export type responsesState = {
    responses: formResponse[]
}

export type responsesActions = {
    addResponse: (response: formResponse) => void
    updateResponse: (responseId: string, data: Record<string, string | boolean | string[]>, status: responseStatus) => void
    deleteResponse: (responseId: string) => void
    getResponsesForForm: (formId: string) => formResponse[]
    getDraft: (formId: string) => formResponse | undefined
}

export const useResponsesStore = create<responsesState & responsesActions>()(persist((set, get) => ({
    responses: [],

    addResponse: (response: formResponse) =>
        set((state) => ({
            responses: [...state.responses, response]
        })),

    updateResponse: (responseId, data, status) =>
        set((state) => ({
            responses: state.responses.map((r) =>
                r.responseId === responseId
                    ? { ...r, data, status, submittedAt: new Date().toISOString() }
                    : r
            )
        })),

    deleteResponse: (responseId) =>
        set((state) => ({
            responses: state.responses.filter((r) => r.responseId !== responseId)
        })),

    getResponsesForForm: (formId) =>
        get().responses.filter((r) => r.formId === formId),

    getDraft: (formId) =>
        get().responses.find((r) => r.formId === formId && r.status === 'draft'),

}), {
    name: 'responses-store'
}))
