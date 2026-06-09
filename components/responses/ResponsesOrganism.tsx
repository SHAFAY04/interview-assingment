"use client"
import React, { useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Card from '@/components/common/Card'
import SecondaryHeading from '@/components/common/SecondaryHeading'
import Text from '@/components/common/Text'
import TextField from '@/components/common/TextField'
import Button from '@/components/common/Button'
import { fieldType, formResponse, useFormsStore, useResponsesStore } from '@/components/common/store'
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
} from '@mui/material'
import { ArrowLeft, CheckCircle, Edit2, Save, Trash2, X } from 'lucide-react'

type FieldValues = Record<string, string | boolean | string[]>
type FieldErrors = Record<string, string>

// ------------------------------------------------------------------
// Detail / Edit panel for a single response
// ------------------------------------------------------------------
function ResponseDetail({
    response,
    fields,
    onClose
}: {
    response: formResponse
    fields: fieldType[]
    onClose: () => void
}) {
    const { updateResponse, deleteResponse } = useResponsesStore()
    const [editing, setEditing] = useState(false)
    const [values, setValues] = useState<FieldValues>(response.data)
    const [errors, setErrors] = useState<FieldErrors>({})

    const setValue = (fieldName: string, val: string | boolean | string[]) => {
        setValues((prev) => ({ ...prev, [fieldName]: val }))
        setErrors((prev) => { const n = { ...prev }; delete n[fieldName]; return n })
    }

    const toggleCheckbox = (fieldName: string, option: string) => {
        const current = (values[fieldName] as string[]) || []
        setValue(fieldName, current.includes(option) ? current.filter(v => v !== option) : [...current, option])
    }

    const validate = () => {
        const newErrors: FieldErrors = {}
        fields.forEach((f) => {
            if (!f.fieldName) return
            const val = values[f.fieldName]
            if (f.fieldRequired) {
                if (f.fieldType === 'Checkbox' && (val as string[]).length === 0) {
                    newErrors[f.fieldName] = `${f.fieldLabel || f.fieldName} is required`
                } else if (f.fieldType !== 'Toggle' && (!val || (val as string).trim() === '')) {
                    newErrors[f.fieldName] = `${f.fieldLabel || f.fieldName} is required`
                }
            }
            if (f.fieldValidationRegex && typeof val === 'string' && val.trim()) {
                try {
                    if (!new RegExp(f.fieldValidationRegex).test(val)) {
                        newErrors[f.fieldName] = `${f.fieldLabel || f.fieldName} format is invalid`
                    }
                } catch { }
            }
        })
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSave = () => {
        if (!validate()) return
        updateResponse(response.responseId, values, 'submitted')
        setEditing(false)
    }

    const handleDelete = () => {
        deleteResponse(response.responseId)
        onClose()
    }

    return (
        <Card variant='secondary'>
            <div className='flex flex-row justify-between w-full items-center mb-4'>
                <div className='flex flex-col space-y-1'>
                    <Text classname='font-semibold text-lg' text={`Response — ${new Date(response.submittedAt).toLocaleString()}`} />
                    <div className='flex flex-row space-x-2'>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${response.status === 'draft' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-100 text-green-700'}`}>
                            {response.status}
                        </span>
                        <Text classname='text-sm opacity-60' text={`v${response.formVersion}`} />
                    </div>
                </div>
                <button
                    type='button'
                    onClick={onClose}
                    className='p-2 rounded-md hover:bg-[var(--color-borders)] hover:cursor-pointer'
                >
                    <X size={18} />
                </button>
            </div>

            {/* field by field */}
            {fields.map((field) => {
                if (!field.fieldName) return null
                const val = values[field.fieldName]
                const err = errors[field.fieldName]

                return (
                    <div key={field.id} className='w-full mb-3'>
                        <div className='flex flex-row space-x-1 mb-1'>
                            <Text classname='font-medium text-sm opacity-70' text={field.fieldLabel || field.fieldName || ''} />
                            {field.fieldRequired && <Text classname='text-red-400 text-sm' text='*' />}
                        </div>

                        {!editing ? (
                            /* VIEW MODE */
                            <Text
                                text={
                                    field.fieldType === 'Toggle'
                                        ? (val ? 'On' : 'Off')
                                        : Array.isArray(val)
                                            ? (val as string[]).join(', ') || '—'
                                            : (val as string) || '—'
                                }
                            />
                        ) : (
                            /* EDIT MODE */
                            <>
                                {(field.fieldType === 'Text' || field.fieldType === 'Email' || field.fieldType === 'Password') && (
                                    <TextField
                                        val={val as string || ''}
                                        onTextChange={(v) => setValue(field.fieldName!, v)}
                                        placeholder={field.fieldPlaceholder || ''}
                                    />
                                )}
                                {field.fieldType === 'TextArea' && (
                                    <textarea
                                        value={val as string || ''}
                                        onChange={(e) => setValue(field.fieldName!, e.target.value)}
                                        rows={3}
                                        className='p-3 rounded-md bg-[var(--color-textFieldBg)] border border-[var(--color-borders)] text-[var(--color-text)] w-full resize-none'
                                    />
                                )}
                                {(field.fieldType === 'Date' || field.fieldType === 'DateTime') && (
                                    <input
                                        type={field.fieldType === 'Date' ? 'date' : 'datetime-local'}
                                        value={val as string || ''}
                                        onChange={(e) => setValue(field.fieldName!, e.target.value)}
                                        className='p-3 rounded-md bg-[var(--color-textFieldBg)] border border-[var(--color-borders)] text-[var(--color-text)]'
                                    />
                                )}
                                {field.fieldType === 'Dropdown' && (
                                    <FormControl size='small' sx={{ minWidth: 200 }}>
                                        <InputLabel>{field.fieldLabel}</InputLabel>
                                        <Select
                                            value={val as string || ''}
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
                                                        checked={(val as string[] || []).includes(opt)}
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
                                        value={val as string || ''}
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
                                                checked={val as boolean || false}
                                                onChange={(e) => setValue(field.fieldName!, e.target.checked)}
                                            />
                                        }
                                        label={val ? 'On' : 'Off'}
                                    />
                                )}
                            </>
                        )}

                        {err && <Text classname='text-red-500 text-sm mt-1' text={err} />}
                    </div>
                )
            })}

            {/* error summary */}
            {Object.keys(errors).length > 0 && (
                <div className='w-full mb-3'>
                    <Text classname='text-red-500 font-semibold text-sm' text='Fix errors above before saving.' />
                </div>
            )}

            {/* action bar */}
            <div className='flex flex-wrap gap-3 mt-4 w-full'>
                {editing ? (
                    <>
                        <Button onClick={handleSave} Icon={Save} text='Save Changes' />
                        <Button onClick={() => { setEditing(false); setValues(response.data); setErrors({}) }} Icon={X} text='Cancel' />
                    </>
                ) : (
                    <Button onClick={() => setEditing(true)} Icon={Edit2} text='Edit' />
                )}
                <button
                    type='button'
                    onClick={handleDelete}
                    className='p-3 rounded-lg bg-red-100 hover:bg-red-200 text-red-600 hover:cursor-pointer flex items-center space-x-2'
                >
                    <Trash2 size={16} />
                    <span className='text-sm'>Delete</span>
                </button>
            </div>

        </Card>
    )
}

// ------------------------------------------------------------------
// Main ResponsesOrganism
// ------------------------------------------------------------------
export default function ResponsesOrganism() {
    const searchParams = useSearchParams()
    const formId = searchParams.get('formId') || ''

    const { getForm } = useFormsStore()
    const { getResponsesForForm } = useResponsesStore()

    const [selectedId, setSelectedId] = useState<string | null>(null)

    const form = getForm(formId)
    const responses = getResponsesForForm(formId)

    const fields: fieldType[] = form
        ? (form.versions.find(v => v.version === form.currentVersion)?.fields || [])
        : []

    const selectedResponse = responses.find(r => r.responseId === selectedId) || null

    if (!form) {
        return (
            <Card variant='primary'>
                <SecondaryHeading text='Responses' />
                <Text text='No form selected or form not found.' />
                <Button href='/forms' Icon={ArrowLeft} text='Back to Forms' />
            </Card>
        )
    }

    return (
        <Card variant='primary'>
            <SecondaryHeading text={`Responses — ${form.formName}`} />
            <Text classname='mb-8' text={`${responses.length} response${responses.length !== 1 ? 's' : ''} · v${form.currentVersion}`} />

            {responses.length === 0 && (
                <Card variant='secondary'>
                    <Text text='No responses yet. Fill the form to get started!' />
                </Card>
            )}

            {/* response list */}
            {responses.map((r) => (
                <div key={r.responseId} className='w-full'>
                    <Card variant='secondary'>
                        <div className='flex flex-row justify-between items-center w-full'>
                            <div className='flex flex-col space-y-1'>
                                <Text text={new Date(r.submittedAt).toLocaleString()} />
                                <div className='flex flex-row space-x-2'>
                                    <span className={`px-2 py-0.5 rounded-full text-xs ${r.status === 'draft' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-100 text-green-700'}`}>
                                        {r.status}
                                    </span>
                                    <Text classname='text-sm opacity-60' text={`v${r.formVersion}`} />
                                </div>
                            </div>

                            <button
                                type='button'
                                onClick={() =>
                                    setSelectedId(selectedId === r.responseId ? null : r.responseId)
                                }
                                className='px-4 py-2 rounded-lg bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-text)] text-sm hover:cursor-pointer'
                            >
                                {selectedId === r.responseId ? 'Close' : 'View'}
                            </button>
                        </div>
                    </Card>

                    {/* inline detail panel */}
                    {selectedId === r.responseId && selectedResponse && (
                        <ResponseDetail
                            response={selectedResponse}
                            fields={fields}
                            onClose={() => setSelectedId(null)}
                        />
                    )}
                </div>
            ))}

            {/* nav */}
            <div className='mt-8 flex flex-wrap gap-4'>
                <Button href={`/fill/${form.formId}`} Icon={CheckCircle} text='Fill Again' />
                <Button href='/forms' Icon={ArrowLeft} text='Back to Forms' />
            </div>

        </Card>
    )
}
