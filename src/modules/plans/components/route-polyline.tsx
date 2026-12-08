import { useMap, useMapsLibrary } from "@vis.gl/react-google-maps";
import { useEffect } from "react";

interface Props {
  path: google.maps.LatLngLiteral[];
  color: string;
}

/** Draws a line through the stops. The library has no Polyline component. */
export const RoutePolyline = ({ path, color }: Props) => {
  const map = useMap();
  const mapsLibrary = useMapsLibrary("maps");

  useEffect(() => {
    if (!map || !mapsLibrary) return;

    const polyline = new mapsLibrary.Polyline({
      path,
      map,
      strokeColor: color,
      strokeOpacity: 0.8,
      strokeWeight: 3,
    });

    // Remove the line when the route changes or the map is closed.
    return () => polyline.setMap(null);
  }, [map, mapsLibrary, path, color]);

  return null;
};
