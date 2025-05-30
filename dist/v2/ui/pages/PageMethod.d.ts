import React from 'react';
interface Props {
    params: Promise<{
        serviceSlug: string;
        entitySlug?: string;
        methodSlug: string;
    }>;
}
export declare const PageMethod: (props: Props) => React.JSX.Element;
export {};
