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
}

export type currentFormState = {

    formId: string,
    formName: string,
    fields: fieldType[]
}
export type currentFormActions = {
    updateFormName: (name: string) => void,
    addField: (field: fieldType) => void,
    updateField: (id: string, updatedField: Partial<fieldType>) => void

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
        },
    ],
    updateFormName: (name: string) => set((state) => ({
        formName: name
    })),
    addField: (field: fieldType) => set((state) => ({
        fields: [...state.fields, field]
    })),
    updateField: (id: string, updatedField: Partial<fieldType>) => set((state) => ({
        //doing ...updatedField will override that specific field
        fields: state.fields.map((field) => field.id === id ? { ...field, ...updatedField } : field)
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
    updateForm: (id: string,  snapshot: {
        formName: string
        fields: fieldType[]
      }) => void
    deleteForm: (id: string) => void
    getForm: (id: string) => savedForm | undefined
}

export const useFormsStore = create<formsState & formsActions>()(persist((set,get) => ({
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