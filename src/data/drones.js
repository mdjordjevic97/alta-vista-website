const dronesMeta = [
  {
    id: 'agras-t100',
    name: 'DJI Agras T100',
    image: 'https://images.unsplash.com/photo-1713952152768-5f28b8093166?w=800&q=80&fit=crop&auto=format',
    color: 'blue',
    path: '/flota/agras-t100',
  },
  {
    id: 'mavic-3m',
    name: 'DJI Mavic 3 Multispectral',
    image: 'https://images.unsplash.com/photo-1506947411487-a56738267384?w=800&q=80&fit=crop&auto=format',
    color: 'emerald',
    path: '/flota/mavic-3m',
  },
]

export function getDrones(t) {
  return dronesMeta.map(meta => ({
    ...meta,
    ...t.drones[meta.id],
  }))
}

export { dronesMeta }
