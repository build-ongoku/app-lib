import { Loader as LoaderMantine } from '@mantine/core';
import React from 'react';
export var ScreenLoader = function (props) {
    return (React.createElement(LoaderMantine, { size: "xl", type: "bars" }));
};
export var ScreenLoaderV2 = function (props) {
    return (React.createElement("div", { style: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' } },
        React.createElement("div", { style: { textAlign: 'center' } },
            React.createElement("div", null, props.message))));
};
