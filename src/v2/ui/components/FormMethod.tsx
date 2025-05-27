'use client'

import { Title, Text } from '@mantine/core'
import { ITypeMinimal } from '../../core'
import { useOngokuApp } from '../../providers/index-client'
import { DtypeFormWrapper } from './FormAddTypeWrapper'
import React from 'react'

export const MethodForm = <ReqT extends ITypeMinimal = any, RespT extends ITypeMinimal = any>(props: { serviceSlug: string; entitySlug?: string; methodSlug: string }) => {
    const { serviceSlug, entitySlug, methodSlug } = props

    const { appInfo } = useOngokuApp()
    if (!appInfo) {
        throw new Error('AppInfo not loaded')
    }

    const mthd = appInfo.getMethod({ service: serviceSlug, entity: entitySlug, method: methodSlug })
    if (!mthd.namespace.method) {
        throw new Error('Method namespace does not have method')
    }
    let unsupported = false
    if (!mthd.requestDtype) {
        unsupported = true
        // throw new Error('Method does not have request type')
    }

    const api = mthd.getAPI()
    if (!api) {
        return <Text> Method {mthd.namespace.method.toCapital()} does not have an API defined. Hence, it cannot be called from a client app.</Text>
    }

    const endpoint = api.getEndpoint()

    return (
        <div>
            <Title order={1}>Method: {mthd.namespace.method.toCapital()}</Title>
            {unsupported || !mthd.requestDtype ? (
                <Text>The {mthd.namespace.method.toCapital()} method is a special method which is not supported by the methods explorer of the Admin UI app.</Text>
            ) : (
                <DtypeFormWrapper<ReqT, RespT> dtype={mthd.requestDtype} postEndpoint={endpoint} method={api.method} />
            )}
        </div>
    )
}
