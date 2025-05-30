'use client';
import React, { useMemo } from 'react';
import { Table, Text, Title, Box, LoadingOverlay } from '@mantine/core';
/**
 * A reusable data table component built with Mantine's Table.
 * Supports row clicking, custom column rendering, and loading states.
 */
export function DataTable(props) {
    var _a = props.data, data = _a === void 0 ? [] : _a, propColumns = props.columns, title = props.title, rowLink = props.rowLink, _b = props.loading, loading = _b === void 0 ? false : _b, _c = props.error, error = _c === void 0 ? null : _c, _d = props.formatCell, formatCell = _d === void 0 ? function (value) { return value; } : _d, _e = props.formatHeader, formatHeader = _e === void 0 ? function (key) {
        return key
            .replace(/([A-Z])/g, ' $1')
            .replace(/^./, function (str) { return str.toUpperCase(); })
            .trim();
    } : _e, _f = props.className, className = _f === void 0 ? '' : _f;
    // Determine columns to display
    var columns = useMemo(function () {
        if (propColumns && propColumns.length > 0)
            return propColumns;
        if (!data || data.length === 0 || !data[0])
            return [];
        return Object.keys(data[0]);
    }, [data, propColumns]);
    // Handle row click
    var handleRowClick = function (item) {
        if (!rowLink)
            return;
        var link = rowLink(item);
        if (link) {
            window.location.href = link;
        }
    };
    var content = null;
    // Render loading state
    if (loading) {
        content = (React.createElement(Box, { pos: "relative", className: className },
            React.createElement(LoadingOverlay, { visible: true, overlayProps: { blur: 2 } }),
            React.createElement(Table, null,
                React.createElement(Table.Thead, null,
                    React.createElement(Table.Tr, null, columns.map(function (column) { return (React.createElement(Table.Th, { key: column },
                        React.createElement(Text, { fw: 600 }, formatHeader(column)))); }))),
                React.createElement(Table.Tbody, null,
                    React.createElement(Table.Tr, null,
                        React.createElement(Table.Td, { colSpan: columns.length, style: { height: '200px' } }))))));
    }
    else if (error) {
        // Render error state
        content = (React.createElement(Box, { className: className, p: "md", style: { border: '1px solid var(--mantine-color-red-3)', borderRadius: 'var(--mantine-radius-md)' } },
            React.createElement(Text, { c: "red" }, error)));
    }
    else if (!data || data.length === 0) {
        // Render empty state
        content = (React.createElement(Box, { className: className, p: "md", style: { textAlign: 'center' } },
            React.createElement(Text, { c: "dimmed" }, "No data available")));
    }
    else {
        // Render table
        content = (React.createElement(Table, { highlightOnHover: !!rowLink },
            React.createElement(Table.Thead, null,
                React.createElement(Table.Tr, null, columns.map(function (column) { return (React.createElement(Table.Th, { key: column },
                    React.createElement(Text, { fw: 600 }, formatHeader(column)))); }))),
            React.createElement(Table.Tbody, null, data.map(function (item, rowIndex) { return (React.createElement(Table.Tr, { key: rowIndex, onClick: function () { return handleRowClick(item); }, style: { cursor: rowLink ? 'pointer' : 'default' } }, columns.map(function (column) {
                var _a;
                return (React.createElement(Table.Td, { key: "".concat(rowIndex, "-").concat(column) }, (_a = formatCell(item[column], column, item)) !== null && _a !== void 0 ? _a : '—'));
            }))); }))));
    }
    return (React.createElement(Box, { className: className },
        title && (React.createElement(Title, { order: 3, mb: "md" }, title)),
        content));
}
export default DataTable;
