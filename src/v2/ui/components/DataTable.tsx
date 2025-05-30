'use client'

import React, { useMemo } from 'react'
import { Table, Text, Title, Box, LoadingOverlay } from '@mantine/core'

export interface DataTableProps<T> {
    /** Array of data objects to display in the table */
    data: T[]
    /** Optional array of column keys to display. If not provided, will be inferred from the first data item */
    columns?: string[]
    /** Optional title to display above the table */
    title?: string
    /** Function that returns a URL when a row is clicked */
    rowLink?: (item: T) => string
    /** Optional loading state */
    loading?: boolean
    /** Optional error message */
    error?: string | null
    /** Optional function to format cell content */
    formatCell?: (value: any, key: string, item: T) => React.ReactNode
    /** Optional function to format column headers */
    formatHeader?: (key: string) => string
    /** Optional class name for the table wrapper */
    className?: string
}

/**
 * A reusable data table component built with Mantine's Table.
 * Supports row clicking, custom column rendering, and loading states.
 */
export function DataTable<T extends Record<string, any>>(props: DataTableProps<T>) {
    const {
        data = [],
        columns: propColumns,
        title,
        rowLink,
        loading = false,
        error = null,
        formatCell = (value) => value,
        formatHeader = (key) =>
            key
                .replace(/([A-Z])/g, ' $1')
                .replace(/^./, (str) => str.toUpperCase())
                .trim(),
        className = '',
    } = props

    // Determine columns to display
    const columns = useMemo(() => {
        if (propColumns && propColumns.length > 0) return propColumns
        if (!data || data.length === 0 || !data[0]) return []
        return Object.keys(data[0])
    }, [data, propColumns])

    // Handle row click
    const handleRowClick = (item: T) => {
        if (!rowLink) return

        const link = rowLink(item)
        if (link) {
            window.location.href = link
        }
    }

    let content = null

    // Render loading state
    if (loading) {
        content = (
            <Box pos="relative" className={className}>
                <LoadingOverlay visible={true} overlayProps={{ blur: 2 }} />
                <Table>
                    <Table.Thead>
                        <Table.Tr>
                            {columns.map((column) => (
                                <Table.Th key={column}>
                                    <Text fw={600}>{formatHeader(column)}</Text>
                                </Table.Th>
                            ))}
                        </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                        <Table.Tr>
                            <Table.Td colSpan={columns.length} style={{ height: '200px' }} />
                        </Table.Tr>
                    </Table.Tbody>
                </Table>
            </Box>
        )
    } else if (error) {
        // Render error state
        content = (
            <Box className={className} p="md" style={{ border: '1px solid var(--mantine-color-red-3)', borderRadius: 'var(--mantine-radius-md)' }}>
                <Text c="red">{error}</Text>
            </Box>
        )
    } else if (!data || data.length === 0) {
        // Render empty state
        content = (
            <Box className={className} p="md" style={{ textAlign: 'center' }}>
                <Text c="dimmed">No data available</Text>
            </Box>
        )
    } else {
        // Render table
        content = (
                <Table highlightOnHover={!!rowLink}>
                    <Table.Thead>
                        <Table.Tr>
                            {columns.map((column) => (
                                <Table.Th key={column}>
                                    <Text fw={600}>{formatHeader(column)}</Text>
                                </Table.Th>
                            ))}
                        </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                        {data.map((item, rowIndex) => (
                            <Table.Tr key={rowIndex} onClick={() => handleRowClick(item)} style={{ cursor: rowLink ? 'pointer' : 'default' }}>
                                {columns.map((column) => (
                                    <Table.Td key={`${rowIndex}-${column}`}>{formatCell(item[column], column, item) ?? '—'}</Table.Td>
                                ))}
                            </Table.Tr>
                        ))}
                    </Table.Tbody>
                </Table>
        )
    }

    return (
        <Box className={className}>
            {title && (
                <Title order={3} mb="md">
                    {title}
                </Title>
            )}
            {content}
        </Box>
    )
}

export default DataTable
