'use client';
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
import { usePromiseValue } from '../../utils/index-client';
import { MethodForm } from '../components/FormMethod';
import React from 'react';
import { ScreenLoaderV2 } from '../layout/ScreenLoader';
import { SafeMantineProvider } from '../../providers/SafeMantineProvider';
export var PageMethod = function (props) {
    var paramsValue = usePromiseValue(props.params, { serviceSlug: '', entitySlug: '', methodSlug: '' });
    if (paramsValue.isLoading) {
        return React.createElement(ScreenLoaderV2, { message: "Loading params..." });
    }
    if (paramsValue.error) {
        throw paramsValue.error;
    }
    return (React.createElement(SafeMantineProvider, null,
        React.createElement(MethodForm, __assign({}, paramsValue.value))));
};
