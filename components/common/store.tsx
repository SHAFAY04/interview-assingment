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
    fieldType: fieldTypes,
    fieldLabel: string | null,
    fieldName: string | null,
    fieldPlaceholder: string | null,
    fieldDefaultValue: string | null,
    fieldRequired: boolean
}

export type formState = {

    formName: string,
    fields: fieldType[]
    formVersion: number
}
export type formActions = {
    updateForm: () => void

}
export const useFormStore = create<formState & formActions>()(persist((set) => ({

    formName: "new form",
    formVersion: 1,
    fields: [
        {
            fieldType: 'Text',
            fieldRequired: true,
            fieldLabel: 'Default Field',
            fieldPlaceholder: "Some blank text",
            fieldDefaultValue: 'Some blank text',
            fieldName: 'defaultTextField'
        }
    ],
    updateForm:()=> set((state: formState) => ({ }))
}),{
    name: 'form-state'
    }
))