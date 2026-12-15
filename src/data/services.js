import { ScanSearch, Droplets, Eye, Sun, Layers } from 'lucide-react'

const servicesMeta = [
  { id: 'mapiranje', path: '/mapiranje', icon: ScanSearch },
  { id: 'prskanje', path: '/prskanje', icon: Droplets },
  { id: 'nadzor', path: '/nadzor', icon: Eye },
  { id: 'sencenje', path: '/sencenje', icon: Sun },
  { id: 'modeliranje', path: '/modeliranje', icon: Layers },
]

export function getServices(t) {
  return servicesMeta.map(meta => ({
    ...meta,
    ...t.services[meta.id],
  }))
}

export { servicesMeta }
