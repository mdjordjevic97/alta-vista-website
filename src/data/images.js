const unsplash = (id, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&fit=crop&auto=format`

export const images = {
  heroHome: unsplash('photo-1560493676-04071c5f467b', 1600),
  droneOverField: unsplash('photo-1713952160156-bb59cac789a9', 800),
  droneSpraying: unsplash('photo-1713952152768-5f28b8093166', 800),
  droneCloseup: unsplash('photo-1506947411487-a56738267384', 800),
  droneWithMountain: unsplash('photo-1566678408000-b4ed750a936e', 800),
  aerialField: unsplash('photo-1560198927-b31ef30c5867', 800),
  greenField: unsplash('photo-1630277975641-38748ee8f41a', 800),
  droneFlying: unsplash('photo-1713952160141-8364b2fca485', 800),
  cropRows: unsplash('photo-1574943320219-553eb213f72d', 800),
  ndviField: unsplash('photo-1499529112087-3cb3b73cec95', 800),
  greenhouse: '/greenhouse.jpg',
  building3d: unsplash('photo-1527576539890-dfa815648363', 800),
}
