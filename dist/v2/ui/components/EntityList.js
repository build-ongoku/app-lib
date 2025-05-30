'use client';
import React from 'react';
import { Button, Text, Title, Card, Container, Pagination, Alert, Loader, Box } from '@mantine/core';
import { DataTable } from './DataTable';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useMemo } from 'react';
import { EntityAddLink, getEntityDetailPath } from './EntityLink';
import { useListEntity } from '../../utils/index-client';
import { MdAdd, MdChat } from 'react-icons/md';
import { useOngokuApp } from '../../providers/OngokuAppProvider';
import { useUIFramework } from '../../providers/UIFrameworkProvider';
dayjs.extend(relativeTime);
export var EntityList = function (props) {
    var _a, _b;
    var entityInfo = props.entityInfo;
    var router = useUIFramework().router;
    var appInfo = useOngokuApp().appInfo;
    // Get the entity from the server
    var _c = useListEntity({
        entityNamespace: entityInfo.namespace.toRaw(),
        data: {},
    }), resp = _c.resp, error = _c.error, loading = _c.loading, fetchDone = _c.fetchDone, fetch = _c.fetch;
    // For pagination - using a fixed value for now since response structure might vary
    var _d = useMemo(function () {
        var currentPage = 1;
        // Since we don't know the exact response structure, using a fixed value of pages
        var totalPages = 1;
        return [
            currentPage,
            function (newPage) {
                // In a real application, this would trigger a new fetch with pagination parameters
                console.log("Changing to page ".concat(newPage));
                // fetch({ page: newPage })
            },
        ];
    }, []), page = _d[0], setPage = _d[1];
    // Generate row link for the data table
    var getRowLink = function (entity) {
        return getEntityDetailPath({ entityInfo: entityInfo, entity: entity });
    };
    // Helper to safely access entity properties
    var getEntityProperty = function (entity, prop) {
        if (entity && prop in entity) {
            var value = entity[prop];
            // Format dates nicely
            if (prop === 'createdAt' || prop === 'updatedAt') {
                return dayjs(value).format('MMM D, YYYY h:mm A');
            }
            return String(value);
        }
        return '';
    };
    // Determine which columns to display
    var getColumns = function (entities) {
        if (!entities || entities.length === 0)
            return ['id', 'createdAt', 'updatedAt'];
        var sample = entities[0];
        var columns = ['id'];
        // Add optional columns if they exist
        if ('name' in sample)
            columns.push('name');
        if ('key' in sample)
            columns.push('key');
        if ('status' in sample)
            columns.push('status');
        // Add standard date columns at the end
        columns.push('createdAt', 'updatedAt');
        return columns;
    };
    // Format column headers for display
    var formatColumnName = function (column) {
        switch (column) {
            case 'id':
                return 'ID';
            case 'createdAt':
                return 'Created';
            case 'updatedAt':
                return 'Updated';
            default:
                return column.charAt(0).toUpperCase() + column.slice(1).replace(/([A-Z])/g, ' $1');
        }
    };
    // Get entities from the response and ensure it's an array
    var entities = Array.isArray((_a = resp === null || resp === void 0 ? void 0 : resp.data) === null || _a === void 0 ? void 0 : _a.items) ? (_b = resp === null || resp === void 0 ? void 0 : resp.data) === null || _b === void 0 ? void 0 : _b.items : [];
    // Helper to get error message
    var getErrorMessage = function (err) {
        if (!err)
            return null;
        if (typeof err === 'string')
            return err;
        if (err instanceof Error)
            return err.message;
        return 'An unknown error occurred';
    };
    // Get columns to display
    var columns = getColumns(entities);
    // Render loading state
    if (loading) {
        return (React.createElement(Container, { style: { padding: '16px' } },
            React.createElement(Card, { shadow: "sm", style: { padding: '16px', borderRadius: '8px', border: '1px solid #eee' } },
                React.createElement("div", { style: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', padding: '32px' } },
                    React.createElement(Loader, { size: "md" }),
                    React.createElement(Text, null, "Loading entities...")))));
    }
    // Render error state
    if (error) {
        return (React.createElement(Container, { style: { padding: '16px' } },
            React.createElement(Card, { shadow: "sm", style: { padding: '16px', borderRadius: '8px', border: '1px solid #eee' } },
                React.createElement("div", { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
                    React.createElement(Title, { order: 3, style: { color: 'red' } }, "Error"),
                    React.createElement(Text, { style: { color: 'red' } }, error ? (typeof error === 'string' ? error : 'Error fetching entities. Please try again.') : ''),
                    React.createElement(Button, { onClick: function () { return fetch(); }, style: { marginTop: '16px' } }, "Retry")))));
    }
    return (React.createElement(Container, { style: { padding: '16px' } },
        React.createElement("div", { style: { display: 'flex', flexDirection: 'column', gap: '16px' } },
            React.createElement(Card, { shadow: "sm", style: { padding: '16px', borderRadius: '8px', border: '1px solid #eee' } },
                React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' } },
                    React.createElement(Title, { order: 2 },
                        entityInfo.getNameFriendly(),
                        " List"),
                    React.createElement("div", { style: { display: 'flex', gap: '8px' } },
                        React.createElement(EntityAddLink, { entityInfo: entityInfo },
                            React.createElement(Button, { style: { display: 'flex', alignItems: 'center', gap: '4px' } },
                                React.createElement(MdAdd, { size: 16 }),
                                " Add New")),
                        React.createElement(Button, { variant: "outline", style: { display: 'flex', alignItems: 'center', gap: '4px' }, onClick: function () {
                                // Generate the chat path manually since param types might not match
                                var path = "/svc/".concat(entityInfo.namespace.service, "/ent/").concat(entityInfo.namespace.entity, "/chat");
                                router.push(path);
                            } },
                            React.createElement(MdChat, { size: 16 }),
                            " Chat"))),
                entities.length === 0 ? (React.createElement(Alert, { color: "blue", title: "No entities found" },
                    "There are no ",
                    entityInfo.getNameFriendly(),
                    " entities available.")) : (React.createElement(React.Fragment, null,
                    React.createElement(Box, { style: { overflowX: 'auto' } },
                        React.createElement(DataTable, { data: entities, columns: columns, rowLink: getRowLink, loading: loading, error: getErrorMessage(error), formatHeader: formatColumnName, formatCell: function (value, key) {
                                var _a;
                                return getEntityProperty((_a = {}, _a[key] = value, _a), key);
                            } }),
                        React.createElement("div", { style: { display: 'flex', justifyContent: 'center', marginTop: '16px' } },
                            React.createElement(Pagination, { value: page, onChange: setPage, total: 1 })))))))));
};
