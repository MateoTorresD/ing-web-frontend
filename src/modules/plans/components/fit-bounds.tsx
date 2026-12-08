import { useMap } from "@vis.gl/react-google-maps";
import { useEffect } from "react";

interface Props {
  points: google.maps.LatLngLiteral[];
}

/** Zooms the map so every point is visible. */
export const FitBounds = ({ points }: Props) => {
  const map = useMap();

  useEffect(() => {
    if (!map || points.length === 0) return;

    const bounds = new google.maps.LatLngBounds();
    points.forEach((point) => bounds.extend(point));
    map.fitBounds(bounds, 48);
  }, [map, points]);

  return null;
};
