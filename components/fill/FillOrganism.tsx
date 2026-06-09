"use client"
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Card from '@/components/common/Card'
import SecondaryHeading from '@/components/common/SecondaryHeading'
import Text from '@/components/common/Text'
import TextField from '@/components/common/TextField'
import Button from '@/components/common/Button'
import { fieldType, useFormsStore, useResponsesStore } from '@/components/common/store'
import {
    FormControl,
    FormControlLabel,
    FormGroup,
    InputLabel,
    MenuItem,
    Select,
    Switch,
    Checkbox,
    Radio,
    RadioGroup,
    FormLabel
} from '@mui/material'
import { ArrowLeft, CheckCircle, Save, Trash2 } from 'lucide-react'

type FieldValues = Record<string, string | boolean | string[]>
type FieldErrors = Record<string, string>

export default function FillOrganism({ formId }: { formId: string }) {
    const router = useRouter()
    const { getForm } = useFormsStore()
    const { addResponse, updateResponse, getDraft } = useResponsesStore()

    const form = getForm(formId)

    // get the latest version's fields
    const fields: fieldType[] = form
        ? (form.versions.find(v => v.version === form.currentVersion)?.fields || [])
        : []

    // initialise field values from defaults or from an existing draft
    const buildDefaults = (): FieldValues => {
        const defaults: FieldValues = {}
        fields.forEach((f) => {
            if (!f.fieldName) return
            if (f.fieldType === 'Toggle') {
                defaults[f.fieldName] = f.fieldDefaultValue === 'true'
            } else if (f.fieldType === 'Checkbox') {
                defaults[f.fieldName] = []
            } else {
                defaults[f.fieldName] = f.fieldDefaultValue || ''
            }
        })
        return defaults
    }

    const [values, setValues] = useState<FieldValues>(buildDefaults)
    const [errors, setErrors] = useState<FieldErrors>({})
    const [draftId, setDraftId] = useState<string | null>(null)
    const [submitted, setSubmitted] = useState(false)

    // load existing draft if any
    useEffect(() => {
        if (!form) return
        const draft = getDraft(formId)
        if (draft) {
            setValues(draft.data)
            setDraftId(draft.responseId)
        }
    }, [formId])

    const setValue = (fieldName: string, val: string | boolean | string[]) => {
        setValues((prev) => ({ ...prev, [fieldName]: val }))
        // clear error on change
        setErrors((prev) => {
            const next = { ...prev }
            delete next[fieldName]
            return next
        })
    }

    const toggleCheckbox = (fieldName: string, option: string) => {
        const current = (values[fieldName] as string[]) || []
        const next = current.includes(option)
            ? current.filter((v) => v !== option)
            : [...current, option]
        setValue(fieldName, next)
    }

    const validate = (): boolean => {
        const newErrors: FieldErrors = {}

        fields.forEach((f) => {
            if (!f.fieldName) return
            const val = values[f.fieldName]

            // required check
            if (f.fieldRequired) {
                if (f.fieldType === 'Toggle') {
                    // toggle being false is still "filled"
                } else if (f.fieldType === 'Checkbox') {
                    if ((val as string[]).length === 0) {
                        newErrors[f.fieldName] = `${f.fieldLabel || f.fieldName} is required`
                    }
                } else {
                    if (!val || (val as string).trim() === '') {
                        newErrors[f.fieldName] = `${f.fieldLabel || f.fieldName} is required`
                    }
                }
            }

    
            if (
                f.fieldValidationRegex &&
                typeof val === 'string' &&
                val.trim() !== ''
            ) {
                try {
                    const regex = new RegExp(f.fieldValidationRegex)
                    if (!regex.test(val)) {
                        newErrors[f.fieldName] = `${f.fieldLabel || f.fieldName} format is invalid`
                    }
                } catch {
                    // invalid regex 
                }
            }
        })

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = () => {
        if (!form) return
        if (!validate()) return

        const response = {
            responseId: draftId || crypto.randomUUID(),
            formId: form.formId,
            formName: form.formName,
            formVersion: form.currentVersion,
            status: 'submitted' as const,
            data: values,
            submittedAt: new Date().toISOString()
        }

        if (draftId) {
            updateResponse(draftId, values, 'submitted')
        } else {
            addResponse(response)
        }

        setSubmitted(true)
    }

    const handleSaveDraft = () => {
        if (!form) return

        if (draftId) {
            updateResponse(draftId, values, 'draft')
        } else {
            const newId = crypto.randomUUID()
            addResponse({
                responseId: newId,
                formId: form.formId,
                formName: form.formName,
                formVersion: form.currentVersion,
                status: 'draft',
                data: values,
                submittedAt: new Date().toISOString()
            })
            setDraftId(newId)
        }
    }

    const handleClear = () => {
        setValues(buildDefaults())
        setErrors({})
    }

    if (!form) {
        return (
            <Card variant='primary'>
                <SecondaryHeading text='Form not found' />
                <Text text='This form does not exist or has been deleted.' />
                <Button href='/forms' Icon={ArrowLeft} text='Back to Forms' />
            </Card>
        )
    }

    if (submitted) {
        return (
            <Card variant='primary'>
                <CheckCircle size={48} className='text-green-500' />
                <SecondaryHeading text='Submitted!' />
                <Text text={`Your response for "${form.formName}" has been saved.`} />
                <div className='flex space-x-4 mt-4'>
                    <Button href={`/responses?formId=${form.formId}`} Icon={CheckCircle} text='View Responses' />
                    <Button href='/forms' Icon={ArrowLeft} text='Back to Forms' />
                </div>
            </Card>
        )
    }

    return (
        <Card variant='primary'>
            <SecondaryHeading text={form.formName} />
            <Text classname='mb-8' text={`Version ${form.currentVersion} · ${fields.length} field${fields.length !== 1 ? 's' : ''}`} />

            {/* FIELDS */}
            {fields.map((field) => {
                if (!field.fieldName) return null
                const err = errors[field.fieldName]

                return (
                    <Card key={field.id} variant='secondary'>
                        <div className='flex flex-col space-y-2 w-full'>

                            {/* label */}
                            <div className='flex flex-row space-x-1'>
                                <Text text={field.fieldLabel || field.fieldName || ''} />
                                {field.fieldRequired && <Text classname='text-red-500' text='*' />}
                            </div>

                            {/* inputs */}
                            {(field.fieldType === 'Text' || field.fieldType === 'Email' || field.fieldType === 'Password') && (
                                <TextField
                                    val={values[field.fieldName!] as string || ''}
                                    onTextChange={(v) => setValue(field.fieldName!, v)}
                                    placeholder={field.fieldPlaceholder || ''}
                                />
                            )}

                            {field.fieldType === 'TextArea' && (
                                <textarea
                                    value={values[field.fieldName!] as string || ''}
                                    onChange={(e) => setValue(field.fieldName!, e.target.value)}
                                    placeholder={field.fieldPlaceholder || ''}
                                    rows={4}
                                    className='p-3 shadow-xl rounded-md bg-[var(--color-textFieldBg)] border border-[var(--color-borders)] text-[var(--color-text)] w-full resize-none'
                                />
                            )}

                            {(field.fieldType === 'Date' || field.fieldType === 'DateTime') && (
                                <input
                                    type={field.fieldType === 'Date' ? 'date' : 'datetime-local'}
                                    value={values[field.fieldName!] as string || ''}
                                    onChange={(e) => setValue(field.fieldName!, e.target.value)}
                                    className='p-3 shadow-xl rounded-md bg-[var(--color-textFieldBg)] border border-[var(--color-borders)] text-[var(--color-text)]'
                                />
                            )}

                            {field.fieldType === 'Dropdown' && (
                                <FormControl size='small' sx={{ minWidth: 200 }}>
                                    <InputLabel>{field.fieldLabel}</InputLabel>
                                    <Select
                                        value={values[field.fieldName!] as string || ''}
                                        label={field.fieldLabel}
                                        onChange={(e) => setValue(field.fieldName!, e.target.value)}
                                    >
                                        {(field.fieldOptions || []).map((opt) => (
                                            <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            )}

                            {field.fieldType === 'Checkbox' && (
                                <FormGroup>
                                    {(field.fieldOptions || []).map((opt) => (
                                        <FormControlLabel
                                            key={opt}
                                            control={
                                                <Checkbox
                                                    checked={(values[field.fieldName!] as string[] || []).includes(opt)}
                                                    onChange={() => toggleCheckbox(field.fieldName!, opt)}
                                                />
                                            }
                                            label={opt}
                                        />
                                    ))}
                                </FormGroup>
                            )}

                            {field.fieldType === 'Radio' && (
                                <RadioGroup
                                    value={values[field.fieldName!] as string || ''}
                                    onChange={(e) => setValue(field.fieldName!, e.target.value)}
                                >
                                    {(field.fieldOptions || []).map((opt) => (
                                        <FormControlLabel key={opt} value={opt} control={<Radio />} label={opt} />
                                    ))}
                                </RadioGroup>
                            )}

                            {field.fieldType === 'Toggle' && (
                                <FormControlLabel
                                    control={
                                        <Switch
                                            checked={values[field.fieldName!] as boolean || false}
                                            onChange={(e) => setValue(field.fieldName!, e.target.checked)}
                                        />
                                    }
                                    label={values[field.fieldName!] ? 'On' : 'Off'}
                                />
                            )}

                            {/* error message */}
                            {err && (
                                <Text classname='text-red-500 text-sm' text={err} />
                            )}

                        </div>
                    </Card>
                )
            })}

            {/* error summary */}
            {Object.keys(errors).length > 0 && (
                <Card variant='secondary'>
                    <Text classname='text-red-500 font-semibold mb-1' text='Please fix the following errors:' />
                    {Object.values(errors).map((e, i) => (
                        <Text key={i} classname='text-red-400 text-sm' text={`• ${e}`} />
                    ))}
                </Card>
            )}

            {/* action buttons */}
            <div className='mt-8 flex flex-wrap gap-4'>
                <Button onClick={handleSubmit} Icon={CheckCircle} text='Submit' />
                <Button onClick={handleSaveDraft} Icon={Save} text='Save Draft' />
                <Button onClick={handleClear} Icon={Trash2} text='Clear' />
                <Button href='/forms' Icon={ArrowLeft} text='Back' />
            </div>

        </Card>
    )
}
