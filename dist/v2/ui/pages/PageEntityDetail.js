'use client';
import { useOngokuApp } from '../../providers/OngokuAppProvider';
import { EntityDetail } from '../components/EntityDetail';
import { usePromiseValue } from '../../utils/index-client';
import React from 'react';
import { ScreenLoaderV2 } from '../layout/ScreenLoader';
import { SafeMantineProvider } from '../../providers/SafeMantineProvider';
export var PageEntityDetail = function (props) {
    var _a = usePromiseValue(props.params, { serviceSlug: '', entitySlug: '', entityIdentifier: '' }), params = _a.value, isLoadingParams = _a.isLoading, errorParams = _a.error;
    var appInfo = useOngokuApp().appInfo;
    if (!appInfo) {
        throw new Error('AppInfo not loaded');
    }
    if (isLoadingParams) {
        return React.createElement(ScreenLoaderV2, { message: "Loading params..." });
    }
    if (errorParams) {
        throw errorParams;
    }
    var entityInfo = appInfo.getEntityInfo({ service: params.serviceSlug, entity: params.entitySlug });
    if (!entityInfo) {
        throw new Error('EntityInfo not found');
    }
    return (React.createElement(React.Fragment, null,
        React.createElement(SafeMantineProvider, null,
            React.createElement(EntityDetail, { entityInfo: entityInfo, identifier: params.entityIdentifier }))));
};
