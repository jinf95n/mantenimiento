// src/lib/getClientConfig.ts

export interface ClientConfig {
  cliente: string
  wa: string
}

const DEFAULTS: ClientConfig = {
  cliente: '',
  wa: '5492646233326', 
}

export function getClientConfig(): ClientConfig {
  if (typeof window === 'undefined') return DEFAULTS

  const params = new URLSearchParams(window.location.search)

  return {
    cliente: params.get('cliente') || DEFAULTS.cliente,
    wa: params.get('wa') || DEFAULTS.wa,
  }
}