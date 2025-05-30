import { ITypeMinimal } from '../../core';
import React from 'react';
export declare const MethodForm: <ReqT extends ITypeMinimal = any, RespT extends ITypeMinimal = any>(props: {
    serviceSlug: string;
    entitySlug?: string;
    methodSlug: string;
}) => React.JSX.Element;
