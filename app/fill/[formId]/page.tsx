import FillOrganism from '@/components/fill/FillOrganism'
import React from 'react'

export default async function FillPage({ params }: { params: Promise<{ formId: string }> }) {
    const { formId } = await params
    return <FillOrganism formId={formId} />
}
