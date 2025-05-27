'use client'

import { usePromiseValue } from '../../utils/index-client'
import { MethodForm } from '../components/FormMethod'
import React from 'react'
import { ScreenLoaderV2 } from '../layout/ScreenLoader'
import { SafeMantineProvider } from '../../providers/SafeMantineProvider'

interface Props {
    params: Promise<{
        serviceSlug: string
        entitySlug?: string
        methodSlug: string
    }>
}

export const PageMethod = (props: Props) => {
    const paramsValue = usePromiseValue(props.params, { serviceSlug: '', entitySlug: '', methodSlug: '' })

    if (paramsValue.isLoading) {
        return <ScreenLoaderV2 message="Loading params..." />
    }
    if (paramsValue.error) {
        throw paramsValue.error
    }
    
    return (
        <SafeMantineProvider>
            <MethodForm {...paramsValue.value} />
        </SafeMantineProvider>
    )
}
