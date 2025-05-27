'use client'

import { useForm } from '@mantine/form'
import { EntityInfo, IEntityMinimal } from '../../core'
import { useOngokuApp, useUIFramework } from '../../providers/index-client'
import { MetaFieldKeys } from '../../utils'
import { Form } from './Form'
import { TypeAddForm } from './FormAdd'
import { joinURL } from '../../utils'
import React from 'react'
import { AddEntityRequestData, getAddEntityMethodAndPath } from '../../utils'
import { Title } from '@mantine/core'

interface EntityAddFormProps<E extends IEntityMinimal = any> {
    entityInfo: EntityInfo<E>
    key?: string // parent key, e.g. 'name', 'address' etc. Set this if this is a nested form, so the child inputs have the correct full key e.g. 'address.street', 'address.city' etc.
    initialData?: Omit<E, MetaFieldKeys>
}

export const EntityAddForm = <E extends IEntityMinimal = any>(props: EntityAddFormProps<E>) => {
    type FormT = Omit<E, MetaFieldKeys>

    const { entityInfo } = props
    const { router } = useUIFramework()

    const initialData = props.initialData || ({} as FormT)

    const form = useForm<FormT>({
        mode: 'uncontrolled',
        validate: {},
        initialValues: initialData,
    })

    const { appInfo } = useOngokuApp()
    if (!appInfo) {
        throw new Error('AppInfo not loaded')
    }

    const typeNs = entityInfo.getTypeNamespace()

    const typeInfo = appInfo.getTypeInfo<E>(typeNs.toRaw())
    if (!typeInfo) {
        throw new Error('TypeInfo not found for ' + typeNs)
    }

    console.log('[EntityAddForm] Rendering...', 'entityInfo', entityInfo)

    const { relPath } = getAddEntityMethodAndPath(entityInfo.namespace.toRaw())

    return (
        <>
            <Title order={1}>Add {entityInfo?.getNameFriendly()}</Title>
            <Form<FormT, E, AddEntityRequestData<E>>
                form={form}
                submitButtonText={`Add ${entityInfo.getNameFriendly()}`}
                onSubmitTransformValues={(values: FormT): AddEntityRequestData<E> => {
                    return {
                        object: values,
                    }
                }}
                postEndpoint={relPath}
                onSuccess={(data: E) => {
                    console.log('[EntityAddForm] [onSuccess]', 'data', data)
                    if (data.id) {
                        const redirectURL = joinURL(entityInfo.namespace.toURLPath(), data.id)
                        console.log('[EntityAddForm] [onSuccess] Redirecting to', redirectURL)
                        const dataParam = encodeURIComponent(JSON.stringify(data))
                        router.push(`${redirectURL}?entityData=${dataParam}`)
                        return
                    }
                }}
            >
                <TypeAddForm typeInfo={typeInfo} form={form} />
            </Form>
        </>
    )
}
