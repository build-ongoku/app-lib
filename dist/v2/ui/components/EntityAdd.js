'use client';
import { useForm } from '@mantine/form';
import { useOngokuApp, useUIFramework } from '../../providers/index-client';
import { Form } from './Form';
import { TypeAddForm } from './FormAdd';
import { joinURL } from '../../utils';
import React from 'react';
import { getAddEntityMethodAndPath } from '../../utils';
import { Title } from '@mantine/core';
export var EntityAddForm = function (props) {
    var entityInfo = props.entityInfo;
    var router = useUIFramework().router;
    var initialData = props.initialData || {};
    var form = useForm({
        mode: 'uncontrolled',
        validate: {},
        initialValues: initialData,
    });
    var appInfo = useOngokuApp().appInfo;
    if (!appInfo) {
        throw new Error('AppInfo not loaded');
    }
    var typeNs = entityInfo.getTypeNamespace();
    var typeInfo = appInfo.getTypeInfo(typeNs.toRaw());
    if (!typeInfo) {
        throw new Error('TypeInfo not found for ' + typeNs);
    }
    console.log('[EntityAddForm] Rendering...', 'entityInfo', entityInfo);
    var relPath = getAddEntityMethodAndPath(entityInfo.namespace.toRaw()).relPath;
    return (React.createElement(React.Fragment, null,
        React.createElement(Title, { order: 1 },
            "Add ", entityInfo === null || entityInfo === void 0 ? void 0 :
            entityInfo.getNameFriendly()),
        React.createElement(Form, { form: form, submitButtonText: "Add ".concat(entityInfo.getNameFriendly()), onSubmitTransformValues: function (values) {
                return {
                    object: values,
                };
            }, postEndpoint: relPath, onSuccess: function (data) {
                console.log('[EntityAddForm] [onSuccess]', 'data', data);
                if (data.id) {
                    var redirectURL = joinURL(entityInfo.namespace.toURLPath(), data.id);
                    console.log('[EntityAddForm] [onSuccess] Redirecting to', redirectURL);
                    var dataParam = encodeURIComponent(JSON.stringify(data));
                    router.push("".concat(redirectURL, "?entityData=").concat(dataParam));
                    return;
                }
            } },
            React.createElement(TypeAddForm, { typeInfo: typeInfo, form: form }))));
};
