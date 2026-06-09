"use client"
import Card from '@/components/common/Card'
import SecondaryHeading from '@/components/common/SecondaryHeading'
import React, { useEffect, useState } from 'react'
import Text from '@/components/common/Text'
import TextField from '@/components/common/TextField'
import Button from '@/components/common/Button'
import { LucideNotepadTextDashed, PlusIcon, Trash2, Upload } from 'lucide-react'
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select
} from "@mui/material"
import { fieldTypes, useCurrentFormStore, useFormsStore } from '@/components/common/store'

export default function HomeOrganism() {

  const {
    formName,
    fields,
    updateFormName,
    addField,
    updateField,
    removeField
  } = useCurrentFormStore()

  const [Err, setErr] = useState<string | null>(null)

  let incrementFieldCount = () => {
    addField({
      id: crypto.randomUUID(),
      fieldType: "Text",
      fieldLabel: "",
      fieldName: "",
      fieldPlaceholder: "",
      fieldDefaultValue: "",
      fieldRequired: false,
      fieldValidationRegex: "",
      fieldOptions: []
    })
  }

  let processFormSave = () => {
    const { formId, formName, fields } = useCurrentFormStore.getState()

    const { forms, addForm, updateForm } = useFormsStore.getState()

    if (!formName.trim()) {
      setErr("Form name can't be empty!")
      return
    }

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

  // field types that support options
  const hasOptions = (type: fieldTypes) =>
    type === 'Dropdown' || type === 'Checkbox' || type === 'Radio'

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
        {Err && <Text classname='text-red-500 mt-1' text={Err} />}
      </Card>

      {/* DYNAMIC FIELDS  */}
      {fields.map((field) => (
        <Card key={field.id} variant="secondary">
          <div className="flex flex-row flex-wrap gap-3 items-center">

            <Text text="Field:" />

            {/* Field type */}
            <FormControl size="small" sx={{ minWidth: 160 }}>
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

            {/* Required */}
            <FormControl size="small" sx={{ minWidth: 130 }}>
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

            <TextField
              val={field.fieldLabel || ""}
              onTextChange={(val) => updateField(field.id, { fieldLabel: val })}
              onChangeErrorReset={setErr}
              placeholder='Field Label'
            />

            <TextField
              val={field.fieldName || ""}
              onTextChange={(val) => updateField(field.id, { fieldName: val })}
              onChangeErrorReset={setErr}
              placeholder='Field Name (key)'
            />

            <TextField
              val={field.fieldPlaceholder || ""}
              onTextChange={(val) => updateField(field.id, { fieldPlaceholder: val })}
              onChangeErrorReset={setErr}
              placeholder='Placeholder'
            />

            <TextField
              val={field.fieldDefaultValue || ""}
              onTextChange={(val) => updateField(field.id, { fieldDefaultValue: val })}
              onChangeErrorReset={setErr}
              placeholder='Default Value'
            />

            {/* Validation Regex */}
            {!hasOptions(field.fieldType) && field.fieldType !== 'Toggle' && field.fieldType !== 'Date' && field.fieldType !== 'DateTime' && (
              <TextField
                val={field.fieldValidationRegex || ""}
                onTextChange={(val) => updateField(field.id, { fieldValidationRegex: val })}
                onChangeErrorReset={setErr}
                placeholder='Validation Regex (e.g. ^[A-Za-z]+$)'
              />
            )}

            {/* Options — for Dropdown, Checkbox, Radio */}
            {hasOptions(field.fieldType) && (
              <TextField
                val={(field.fieldOptions || []).join(', ')}
                onTextChange={(val) =>
                  updateField(field.id, {
                    fieldOptions: val.split(',').map((s) => s.trim()).filter(Boolean)
                  })
                }
                onChangeErrorReset={setErr}
                placeholder='Options (comma separated)'
                classname='min-w-[220px]'
              />
            )}

            {/* Remove field */}
            <button
              type="button"
              onClick={() => removeField(field.id)}
              className="ml-2 p-2 rounded-md text-red-500 hover:bg-red-50 hover:cursor-pointer"
            >
              <Trash2 size={18} />
            </button>

          </div>
        </Card>
      ))}

      {/* buttons */}
      <div className='mt-8 flex flex-wrap gap-4'>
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
