"use client"
import Card from '@/components/common/Card'
import SecondaryHeading from '@/components/common/SecondaryHeading'
import React, { useEffect, useState } from 'react'
import Text from '@/components/common/Text'
import TextField from '@/components/common/TextField'
import Button from '@/components/common/Button'
import { LucideNotepadTextDashed, PlusIcon, Upload } from 'lucide-react'
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select
} from "@mui/material"
import { fieldTypes, useCurrentFormStore, useFormsStore } from '@/components/common/store'

export default function page() {

  const {
    formName,
    fields,
    updateFormName,
    addField,
    updateField
  } = useCurrentFormStore()

  const [Err, setErr] = useState<string | null>(null)

  // ADD FIEL
  let incrementFieldCount = () => {
    addField({
      id: crypto.randomUUID(),
      fieldType: "Text",
      fieldLabel: "",
      fieldName: "",
      fieldPlaceholder: "",
      fieldDefaultValue: "",
      fieldRequired: false
    })
  }

  let processFormSave = () => {
    const { formId, formName, fields } = useCurrentFormStore.getState()
  
    const { forms, addForm, updateForm } = useFormsStore.getState()
  
    const existingForm = forms.find(f => f.formId === formId)
  
    if (!existingForm) {
      const newForm = {
        formId: formId === 'abc' ? crypto.randomUUID() : formId,
        formName,
        currentVersion: 1,
        versions: [
          {
            version: 1,
            fields,
            createdAt: new Date().toISOString(),
          },
        ],
      }
  
      addForm(newForm)
      return
    }
  
    //else we update the form because it probably exisits in the forms store
    updateForm(formId, {
      formName,
      fields,
    })
  }
  
  useEffect(() => {
    if (formName == "") {
      setErr("Form name cant be empty!")
    } else {
      setErr(null)
    }
  }, [formName])

  return (
    <Card variant='primary'>
      <SecondaryHeading text='Form Builder' />
      <Text classname='mb-14' text='design your forms according to your needs!' />

      {/* FORM NAME */}
      <Card variant='secondary'>
        <div className='flex flex-row space-x-3'>
          <Text classname='mt-3' text='Enter your Form name:' />
          <TextField
            onTextChange={updateFormName}
            onChangeErrorReset={setErr}
            val={formName}
          />
        </div>
      </Card>

      {/* DYNAMIC FIELDS  */}
      {fields.map((field, index) => (
        <Card key={field.id} variant="secondary">
          <div className="flex flex-row space-x-5">

            <Text text="Choose a field:" />

            {/* Field type */}
            <FormControl size="small" sx={{ minWidth: 200 }}>
              <InputLabel>Field Type</InputLabel>

              <Select
                value={field.fieldType}
                label="Field Type"
                onChange={(e) =>
                  updateField(field.id, {
                    fieldType: e.target.value as fieldTypes
                  })
                }
              >
                <MenuItem value="Text">Text</MenuItem>
                <MenuItem value="Email">Email</MenuItem>
                <MenuItem value="Password">Password</MenuItem>
                <MenuItem value="TextArea">Text Area</MenuItem>
                <MenuItem value="Date">Date</MenuItem>
                <MenuItem value="DateTime">Date Time</MenuItem>
                <MenuItem value="Dropdown">Dropdown</MenuItem>
                <MenuItem value="Checkbox">Checkbox</MenuItem>
                <MenuItem value="Radio">Radio Group</MenuItem>
                <MenuItem value="Toggle">Toggle</MenuItem>
              </Select>
            </FormControl>

            {/*required  */}
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Required</InputLabel>

              <Select
                value={field.fieldRequired}
                label="Required"
                onChange={(e) =>
                  updateField(field.id, {
                    fieldRequired: e.target.value === "true"
                  })
                }
              >
                <MenuItem value="true">True</MenuItem>
                <MenuItem value="false">False</MenuItem>
              </Select>
            </FormControl>

            {/* text input */}
            <TextField
              val={field.fieldLabel || ""}
              onTextChange={(val) =>
                updateField(field.id, { fieldLabel: val })
              }
              onChangeErrorReset={setErr}
              placeholder='Field Label here!'
            />

            <TextField
              val={field.fieldName || ""}
              onTextChange={(val) =>
                updateField(field.id, { fieldName: val })
              }
              onChangeErrorReset={setErr}
              placeholder='Field name here!'
            />

            <TextField
              val={field.fieldPlaceholder || ""}
              onTextChange={(val) =>
                updateField(field.id, { fieldPlaceholder: val })
              }
              onChangeErrorReset={setErr}
              placeholder='Field placeholder here!'
            />

            <TextField
              val={field.fieldDefaultValue || ""}
              onTextChange={(val) =>
                updateField(field.id, { fieldDefaultValue: val })
              }
              onChangeErrorReset={setErr}
              placeholder='Field default value here!'
            />

          </div>
        </Card>
      ))}

      {/* buttons for new field and save form */}
      <div className='mt-8 flex space-x-5'>
        <Button
          onClick={incrementFieldCount}
          Icon={PlusIcon}
          text='Add Field'
        />

        <Button
          onClick={processFormSave}
          Icon={Upload}
          text='Save Form'
        />
        <Button
          href='/forms'
          Icon={LucideNotepadTextDashed}
          text='List Forms'
        />
      </div>

    </Card>
  )
}