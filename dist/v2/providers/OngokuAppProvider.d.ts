import React from 'react';
import { AppInfo, AppInfoReq } from '../core/app';
type AppContextState = {
    appInfo: AppInfo | null;
    loading: boolean;
    error: Error | null;
};
type AppProviderProps = {
    appReq: AppInfoReq;
    children: React.ReactNode;
    applyOverrides?: (app: AppInfo) => Promise<AppInfo>;
};
export declare const OngokuAppProvider: React.FC<AppProviderProps>;
export declare const useOngokuApp: () => AppContextState;
export declare const withOngokuApp: <P extends object>(Component: React.ComponentType<P & {
    appInfo: AppInfo;
}>) => React.FC<P>;
export {};
