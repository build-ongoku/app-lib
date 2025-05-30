import React from 'react';
export interface DataTableProps<T> {
    /** Array of data objects to display in the table */
    data: T[];
    /** Optional array of column keys to display. If not provided, will be inferred from the first data item */
    columns?: string[];
    /** Optional title to display above the table */
    title?: string;
    /** Function that returns a URL when a row is clicked */
    rowLink?: (item: T) => string;
    /** Optional loading state */
    loading?: boolean;
    /** Optional error message */
    error?: string | null;
    /** Optional function to format cell content */
    formatCell?: (value: any, key: string, item: T) => React.ReactNode;
    /** Optional function to format column headers */
    formatHeader?: (key: string) => string;
    /** Optional class name for the table wrapper */
    className?: string;
}
/**
 * A reusable data table component built with Mantine's Table.
 * Supports row clicking, custom column rendering, and loading states.
 */
export declare function DataTable<T extends Record<string, any>>(props: DataTableProps<T>): React.JSX.Element;
export default DataTable;
