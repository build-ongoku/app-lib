'use client'

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react'
import { AppInfo, AppInfoReq } from '../core/app'

type AppContextState = {
  appInfo: AppInfo | null
  loading: boolean
  error: Error | null
}

type AppProviderProps = {
  appReq: AppInfoReq
  children: React.ReactNode
  applyOverrides?: (app: AppInfo) => Promise<AppInfo>
}

const AppContext = createContext<AppContextState | undefined>(undefined)

export const OngokuAppProvider: React.FC<AppProviderProps> = ({
  appReq,
  children,
  applyOverrides,
}) => {
  const [state, setState] = useState<Omit<AppContextState, 'appInfo'> & { appInfo: AppInfo | null }>({
    appInfo: null,
    loading: true,
    error: null,
  })

  const initializeApp = useCallback(async () => {
    if (state.loading && state.appInfo) return
    
    try {
      
      let currentApp = new AppInfo(appReq)
      
      if (applyOverrides) {
        currentApp = await applyOverrides(currentApp)
      }
      
      setState({
        appInfo: currentApp,
        loading: false,
        error: null,
      })
    } catch (error) {
      console.error('[OngokuAppProvider] Initialization error:', error)
      setState({
        appInfo: null,
        loading: false,
        error: error instanceof Error ? error : new Error('Failed to initialize app')
      })
    }
  }, [appReq, applyOverrides, state.loading])

  useEffect(() => {
    initializeApp()
  }, [initializeApp])

  const contextValue = useMemo(() => ({
    appInfo: state.appInfo,
    loading: state.loading,
    error: state.error,
  }), [state.appInfo, state.loading, state.error])

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  )
}

export const useOngokuApp = (): AppContextState => {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useOngokuApp must be used within an OngokuAppProvider')
  }
  return context
}

export const withOngokuApp = <P extends object>(
  Component: React.ComponentType<P & { appInfo: AppInfo }>
): React.FC<P> => {
  const WrappedComponent: React.FC<P> = (props) => {
    const { appInfo, loading, error } = useOngokuApp()

    if (loading) return <div>Loading app...</div>
    if (error) return <div>Error loading app: {error.message}</div>
    if (!appInfo) return <div>App not initialized</div>

    return <Component {...props} appInfo={appInfo} />
  }
  
  WrappedComponent.displayName = `withOngokuApp(${Component.displayName || Component.name || 'Component'})`
  return WrappedComponent
}
