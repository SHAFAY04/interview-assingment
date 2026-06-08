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
    id:number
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
    updateFormName: (name:string) => void,
    addField:(field:fieldType)=>void,
    updateField: (id: number, updatedField: Partial<fieldType>) => void

}
export const useFormStore = create<formState & formActions>()(persist((set) => ({
    formName: "new form",
    formVersion: 1,
    fields: [
      {
        id:0,
        fieldType:'Text',
        fieldRequired:true,
        fieldLabel:'Default Field',
        fieldPlaceholder:'Some blank text',
        fieldDefaultValue:'Some blank text',
        fieldName:'defaultTextField',
      },
    ],
    updateFormName:(name:string)=>set((state)=>({
        formName:name,
        formVersion:state.formVersion+1
    })),
    addField:(field:fieldType)=>set((state)=>({
        fields:[...state.fields,field],
        formVersion:state.formVersion+1
    })),
    updateField:(id:number,updatedField:Partial<fieldType>)=>set((state)=>({
        fields:state.fields.map((field)=>field.id === id ? { ...field, ...updatedField } : field),
        formVersion:state.formVersion+1
    }))
}),{
    name: 'form-state'
    }
))