'use client'

import { useOngokuApp } from '../../providers/OngokuAppProvider'
import { IEntityMinimal } from '../../core'
import { EntityDetail } from '../components/EntityDetail'
import { usePromiseValue } from '../../utils/index-client'
import React from 'react'
import { ScreenLoaderV2 } from '../layout/ScreenLoader'
import { SafeMantineProvider } from '../../providers/SafeMantineProvider'

export interface PageEntityDetailProps {
    params: Promise<{ serviceSlug: string; entitySlug: string; entityIdentifier: string }>
}

export const PageEntityDetail = <E extends IEntityMinimal = any>(props: PageEntityDetailProps) => {
    const { value: params, isLoading: isLoadingParams, error: errorParams } = usePromiseValue(props.params, { serviceSlug: '', entitySlug: '', entityIdentifier: '' })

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
                <EntityDetail entityInfo={entityInfo} identifier={params.entityIdentifier} />
            </SafeMantineProvider>
        </>
    )
}
