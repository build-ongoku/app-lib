import { EntityInfo, IEntityMinimal } from '../../core';
import { MetaFieldKeys } from '../../utils';
import React from 'react';
interface EntityAddFormProps<E extends IEntityMinimal = any> {
    entityInfo: EntityInfo<E>;
    key?: string;
    initialData?: Omit<E, MetaFieldKeys>;
}
export declare const EntityAddForm: <E extends IEntityMinimal = any>(props: EntityAddFormProps<E>) => React.JSX.Element;
export {};
