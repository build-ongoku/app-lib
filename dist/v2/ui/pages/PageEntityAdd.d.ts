import React from 'react';
import { IEntityMinimal } from '../../core';
interface Props {
    params: Promise<{
        serviceSlug: string;
        entitySlug: string;
    }>;
}
export declare const PageEntityAdd: <E extends IEntityMinimal = any>(props: Props) => React.JSX.Element;
export {};
