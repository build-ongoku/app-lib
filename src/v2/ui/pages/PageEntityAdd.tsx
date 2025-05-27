'use client'

import React from 'react'
import { useOngokuApp } from '../../providers/OngokuAppProvider'
import { IEntityMinimal } from '../../core'
import { usePromiseValue } from '../../utils/index-client'
import { ScreenLoaderV2 } from '../layout/ScreenLoader'
import { SafeMantineProvider } from '../../providers/SafeMantineProvider'
import { EntityAddForm } from '../components/EntityAdd'

interface Props {
    params: Promise<{ serviceSlug: string; entitySlug: string }>
}

export const PageEntityAdd = <E extends IEntityMinimal = any>(props: Props) => {
    const { value: params, isLoading: isLoadingParams, error: errorParams } = usePromiseValue(props.params, { serviceSlug: '', entitySlug: '' })

    const { appInfo } = useOngokuApp()
    if (!appInfo) {
        throw new Error('AppInfo not loaded')
    }

    if (isLoadingParams) {
        return <ScreenLoaderV2 message="Loading params..." />
    }

    if (errorParams) {
        throw errorParams
    }

    const entityInfo = appInfo.getEntityInfo<E>({ service: params.serviceSlug, entity: params.entitySlug })
    if (!entityInfo) {
        throw new Error('EntityInfo not found')
    }

    return (
        <>
            <SafeMantineProvider>
                <EntityAddForm entityInfo={entityInfo} />
            </SafeMantineProvider>
        </>
    )
}
