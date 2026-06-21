import { Camera, Droplets, ScanSearch, Eye, Sun } from 'lucide-react'

const servicesMeta = [
  { id: 'mapiranje', path: '/mapiranje', icon: Camera },
  { id: 'prskanje', path: '/prskanje', icon: Droplets },
  { id: 'analiza', path: '/analiza', icon: ScanSearch },
  { id: 'nadzor', path: '/nadzor', icon: Eye },
  { id: 'sencenje', path: '/sencenje', icon: Sun },
]

export function getServices(t) {
  return servicesMeta.map(meta => ({
    ...meta,
    ...t.services[meta.id],
  }))
}

export { servicesMeta }
