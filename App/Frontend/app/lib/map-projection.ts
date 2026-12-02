// The one map projection used for the dotted world, country outlines and university pins.
// Equirectangular (lng → x, lat → y), cropped to inhabited latitudes so the map isn't mostly ice.
const width = 1000;
const north = 84;
const south = -58;

export const MAP = { width, north, south, height: Math.round((width * (north - south)) / 360) };

/** [x, y] in map units for a latitude/longitude. */
export function project(lat: number, lng: number): [number, number] {
  return [((lng + 180) / 360) * MAP.width, ((MAP.north - lat) / (MAP.north - MAP.south)) * MAP.height];
}
