import { Loader as LoaderMantine } from '@mantine/core'
import React from 'react'

export const ScreenLoader = (props: {}) => {
    return (
        <LoaderMantine size="xl" type="bars" />
    )
}

export const ScreenLoaderV2 = (props: { message: string }) => {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <div style={{ textAlign: 'center' }}>
                    <div>{props.message}</div>
                </div>
            </div>
    )
}
