"use client"
import React from 'react'
import Card from '@/components/common/Card'
import SecondaryHeading from '@/components/common/SecondaryHeading'
import Text from '@/components/common/Text'
import Button from '@/components/common/Button'
import { useFormsStore, useCurrentFormStore } from '@/components/common/store'
import { ClipboardList, Edit2, HomeIcon, PlusCircle, Trash2 } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function FormsOrganism() {
    const { forms, deleteForm } = useFormsStore()
    const { loadForm, resetForm } = useCurrentFormStore()
    const router = useRouter()

    const handleEdit = (formId: string) => {
        const form = useFormsStore.getState().getForm(formId)
        if (!form) return
        // load the current version fields into the form builder
        const currentFields = form.versions.find(v => v.version === form.currentVersion)?.fields || []
        loadForm(form.formId, form.formName, currentFields)
        router.push('/home')
    }

    const handleNewForm = () => {
        resetForm()
        router.push('/home')
    }

    return (
        <Card variant='primary'>
            <SecondaryHeading text='Your Forms' />
            <Text classname='mb-10' text='manage all your saved forms here' />

            {forms.length === 0 && (
                <Card variant='secondary'>
                    <Text text="No forms saved yet. Go create one!" />
                </Card>
            )}

            {forms.map((form) => (
                <Card key={form.formId} variant='secondary'>
                    <div className='flex flex-row items-center justify-between w-full flex-wrap gap-4'>

                        {/* left: name + version info */}
                        <div className='flex flex-col space-y-1'>
                            <Text classname='text-xl font-semibold' text={form.formName} />
                            <div className='flex flex-row space-x-3 items-center flex-wrap gap-2'>
                                <span className='px-2 py-0.5 rounded-full text-xs bg-[var(--color-button)] text-[var(--color-text)]'>
                                    v{form.currentVersion} current
                                </span>
                                <Text classname='text-sm opacity-60' text={`${form.versions.length} version${form.versions.length > 1 ? 's' : ''}`} />
                                <Text classname='text-sm opacity-60' text={`${form.versions.find(v => v.version === form.currentVersion)?.fields.length || 0} fields`} />
                            </div>

                            {/* version history pills */}
                            <div className='flex flex-row flex-wrap gap-1 mt-1'>
                                {form.versions.map((v) => (
                                    <span
                                        key={v.version}
                                        className='px-2 py-0.5 rounded text-xs border border-[var(--color-borders)] text-[var(--color-text)] opacity-70'
                                    >
                                        v{v.version} — {new Date(v.createdAt).toLocaleDateString()}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* right: action buttons */}
                        <div className='flex flex-row space-x-3'>
                            <Button
                                href={`/fill/${form.formId}`}
                                Icon={ClipboardList}
                                text='Fill'
                            />
                            <Button
                                href={`/responses?formId=${form.formId}`}
                                Icon={ClipboardList}
                                text='Responses'
                            />
                            <Button
                                onClick={() => handleEdit(form.formId)}
                                Icon={Edit2}
                                text='Edit'
                            />
                            <button
                                type='button'
                                onClick={() => deleteForm(form.formId)}
                                className='p-3 rounded-lg bg-red-100 hover:bg-red-200 text-red-600 hover:cursor-pointer'
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>

                    </div>
                </Card>
            ))}

            {/* bottom nav */}
            <div className='mt-8 flex space-x-4'>
                <Button onClick={handleNewForm} Icon={PlusCircle} text='New Form' />
                <Button href='/' Icon={HomeIcon} text='Home' />
            </div>

        </Card>
    )
}
