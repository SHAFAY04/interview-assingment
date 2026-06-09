import ResponsesOrganism from '@/components/responses/ResponsesOrganism'
import React, { Suspense } from 'react'

export default function ResponsesPage() {
    return (
        <Suspense>
            <ResponsesOrganism />
        </Suspense>
    )
}
