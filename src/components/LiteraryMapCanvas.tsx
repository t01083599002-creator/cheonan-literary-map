import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { hasCoordinates } from '../data/literaryData';
import {
  CATEGORY_MAP,
  LiteraryCategory,
  LiteraryPlace,
} from '../types/literary';

// Cheonan central coordinates & initial zoom level 11
const CHEONAN_CENTER: [number, number] = [36.8151, 127.1139];
const INITIAL_ZOOM = 11;
const CLUSTER_PIXEL_RADIUS = 38;

type MappablePlace = LiteraryPlace & { lat: number; lng: number };

interface LiteraryMapCanvasProps {
  places: LiteraryPlace[];
  selectedPlace: LiteraryPlace | null;
  fitBoundsTrigger: number;
  onSelectPlace: (place: LiteraryPlace) => void;
}

function getPlaceTooltipText(place: LiteraryPlace): string {
  const placeName = place.placeName?.trim();
  if (placeName && placeName !== place.title) {
    return `${placeName} · ${place.title}`;
  }
  return place.title;
}

function getMarkerIconSvg(category: LiteraryCategory): string {
  if (category === 'space') {
    // Crisp white bookstore / literary hall icon
    return `
      <g transform="translate(13, 13)">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path d="M3 10L12 4L21 10" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="5" y="10" width="14" height="10" stroke="#FFFFFF" stroke-width="1.75"/>
          <path d="M10 20V14.5C10 13.3 14 13.3 14 14.5V20" stroke="#FFFFFF" stroke-width="1.75"/>
        </svg>
      </g>
    `;
  }
  if (category === 'work') {
    // Crisp white open book icon
    return `
      <g transform="translate(13, 13)">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path d="M3.5 6.5C7 5 10.5 5.8 12 7.5C13.5 5.8 17 5 20.5 6.5V17.5C17 16 13.5 16.8 12 18.5C10.5 16.8 7 16 3.5 17.5V6.5Z" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
          <line x1="12" y1="7.5" x2="12" y2="18.5" stroke="#FFFFFF" stroke-width="1.75"/>
        </svg>
      </g>
    `;
  }
  // Crisp white quill / fountain pen icon
  return `
    <g transform="translate(13, 13)">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
        <path d="M18.5 4.5C14.2 5.2 10.5 8.2 8.2 13L6.5 17.5L11 15.8C15.8 13.5 18.8 9.8 19.5 5.5L18.5 4.5Z" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M6.5 17.5L13 11" stroke="#FFFFFF" stroke-width="1.65" stroke-linecap="round"/>
        <path d="M4.5 19.5H18" stroke="#FFFFFF" stroke-width="1.65" stroke-linecap="round"/>
      </svg>
    </g>
  `;
}

function buildPerforatedTeethSvg(): string {
  const teethCoords = [8.5, 14.3, 20.1, 25.9, 31.7, 37.5];
  const circles: string[] = [];
  teethCoords.forEach((pos) => {
    circles.push(`<circle cx="${pos}" cy="4.5" r="2.1" fill="#FFFFFF" />`);
    circles.push(`<circle cx="${pos}" cy="41.5" r="2.1" fill="#FFFFFF" />`);
    circles.push(`<circle cx="4.5" cy="${pos}" r="2.1" fill="#FFFFFF" />`);
    circles.push(`<circle cx="41.5" cy="${pos}" r="2.1" fill="#FFFFFF" />`);
  });
  return circles.join('');
}

const STAMP_TEETH_SVG = buildPerforatedTeethSvg();

function createInvertedStampMarkerHtml(
  place: LiteraryPlace,
  isSelected: boolean,
  clusterCount: number,
  extraColors: string[],
): string {
  const meta = CATEGORY_MAP[place.category];

  return `
    <div class="literary-stamp-pin-inner ${isSelected ? 'is-selected' : ''}" style="position:relative;width:48px;height:54px;display:flex;align-items:center;justify-content:center;cursor:pointer;">
      <svg
        viewBox="0 0 46 54"
        width="46"
        height="54"
        style="overflow:visible;filter:drop-shadow(0 2px 5px rgba(24,28,26,0.34));"
        aria-hidden="true"
      >
        ${
          clusterCount > 1
            ? `<rect x="8.5" y="1" width="35" height="35" fill="#F5F3EE" stroke="#242825" stroke-opacity="0.38" stroke-width="1" />`
            : ''
        }
        ${
          isSelected
            ? `<rect x="0.8" y="0.8" width="44.4" height="44.4" fill="none" stroke="#242825" stroke-width="2.6" />`
            : ''
        }
        <!-- White pointer triangle at bottom -->
        <polygon points="17.5,41 28.5,41 23,51" fill="#FFFFFF" />
        <polygon points="19.5,41 26.5,41 23,48" fill="${meta.color}" />
        <!-- White perforated postage stamp backing (~41px outer teeth span) -->
        <rect x="4.5" y="4.5" width="37" height="37" fill="#FFFFFF" />
        ${STAMP_TEETH_SVG}
        <!-- Opaque solid category color body -->
        <rect x="7.5" y="7.5" width="31" height="31" fill="${meta.color}" />
        <!-- Subtle inner white dashed stamp border -->
        <rect
          x="9.5"
          y="9.5"
          width="27"
          height="27"
          fill="none"
          stroke="#FFFFFF"
          stroke-opacity="0.54"
          stroke-width="0.9"
          stroke-dasharray="2 1.8"
        />
        ${getMarkerIconSvg(place.category)}
      </svg>
      ${
        clusterCount > 1
          ? `<span style="
              position:absolute;
              top:-2px;
              right:-1px;
              min-width:19px;
              height:19px;
              padding:0 4px;
              background:#1f3968;
              color:#FFFFFF;
              border:2px solid #FFFFFF;
              font-family:'IBM Plex Mono',monospace;
              font-size:10.5px;
              font-weight:600;
              line-height:15px;
              text-align:center;
              box-shadow:0 1px 4px rgba(24,28,26,0.3);
            ">${clusterCount}</span>`
          : ''
      }
      ${
        clusterCount > 1 && extraColors.length > 1
          ? `<div style="position:absolute;bottom:8px;right:4px;display:flex;gap:2px;">
              ${extraColors
                .slice(0, 3)
                .map(
                  (col) =>
                    `<span style="width:6px;height:6px;background:${col};border:1px solid #FFFFFF;display:block;"></span>`,
                )
                .join('')}
            </div>`
          : ''
      }
    </div>
  `;
}

export const LiteraryMapCanvas: React.FC<LiteraryMapCanvasProps> = ({
  places,
  selectedPlace,
  fitBoundsTrigger,
  onSelectPlace,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const hasFittedInitialRef = useRef(false);
  const prevFitTriggerRef = useRef(fitBoundsTrigger);
  const selectedPlaceRef = useRef(selectedPlace);
  selectedPlaceRef.current = selectedPlace;

  // Track map zoom & expanded spiderfy cluster key
  const [zoomVersion, setZoomVersion] = useState(0);
  const [expandedClusterKey, setExpandedClusterKey] = useState<string | null>(
    null,
  );

  // Initialize Leaflet + OpenStreetMap centered on Cheonan at zoom 11
  useEffect(() => {
    const container = containerRef.current;
    if (!container || mapRef.current) return;

    const map = L.map(container, {
      center: CHEONAN_CENTER,
      zoom: INITIAL_ZOOM,
      zoomControl: false,
      scrollWheelZoom: true,
      dragging: true,
      touchZoom: true,
      doubleClickZoom: true,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    }).addTo(map);

    const markersLayer = L.layerGroup().addTo(map);
    mapRef.current = map;
    markersLayerRef.current = markersLayer;

    const handleZoomEnd = () => {
      setZoomVersion((v) => v + 1);
    };
    const handleMapClick = () => {
      setExpandedClusterKey(null);
    };

    map.on('zoomend', handleZoomEnd);
    map.on('click', handleMapClick);

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(container);

    const initTimer = window.setTimeout(() => {
      map.invalidateSize();
    }, 180);

    return () => {
      window.clearTimeout(initTimer);
      map.off('zoomend', handleZoomEnd);
      map.off('click', handleMapClick);
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
      hasFittedInitialRef.current = false;
    };
  }, []);

  // Reset expanded spiderfy when filtered list changes
  useEffect(() => {
    setExpandedClusterKey(null);
  }, [places]);

  // Render clustered / spiderfied inverted stamp markers
  useEffect(() => {
    const layer = markersLayerRef.current;
    const map = mapRef.current;
    if (!layer || !map) return;

    layer.clearLayers();

    const mappablePlaces = places.filter(hasCoordinates);
    if (mappablePlaces.length === 0) return;

    // 1. Cluster nearby markers based on current pixel distance
    const clusters: Array<{
      key: string;
      centerLatLng: L.LatLng;
      anchorPoint: L.Point;
      items: MappablePlace[];
    }> = [];

    mappablePlaces.forEach((place) => {
      const point = map.latLngToLayerPoint([place.lat, place.lng]);
      const match = clusters.find(
        (c) => c.anchorPoint.distanceTo(point) < CLUSTER_PIXEL_RADIUS,
      );
      if (match) {
        match.items.push(place);
      } else {
        clusters.push({
          key: `${place.lat.toFixed(6)},${place.lng.toFixed(6)}`,
          centerLatLng: L.latLng(place.lat, place.lng),
          anchorPoint: point,
          items: [place],
        });
      }
    });

    // 2. Render each cluster (single stamp, spiderfied fan, or multi-stamp cluster pin)
    clusters.forEach((cluster) => {
      const group = cluster.items;

      if (group.length === 1) {
        const place = group[0];
        const isSelected = selectedPlace?.id === place.id;
        const icon = L.divIcon({
          className: 'literary-stamp-pin',
          iconSize: [48, 54],
          iconAnchor: [24, 52],
          tooltipAnchor: [0, -46],
          html: createInvertedStampMarkerHtml(place, isSelected, 1, []),
        });

        const marker = L.marker([place.lat, place.lng], {
          icon,
          zIndexOffset: isSelected ? 1000 : 100,
        });

        marker.bindTooltip(getPlaceTooltipText(place), {
          direction: 'top',
          offset: [0, -46],
          opacity: 1,
          className: 'literary-map-tooltip',
        });

        marker.on('click', (e) => {
          L.DomEvent.stopPropagation(e);
          onSelectPlace(place);
        });

        marker.addTo(layer);
        return;
      }

      const containsSelected = group.some(
        (item) => selectedPlace?.id === item.id,
      );
      const isExpanded =
        expandedClusterKey === cluster.key || containsSelected;

      // Average geographic center for the cluster anchor
      const avgLat =
        group.reduce((sum, p) => sum + p.lat, 0) / group.length;
      const avgLng =
        group.reduce((sum, p) => sum + p.lng, 0) / group.length;
      const anchorLatLng = L.latLng(avgLat, avgLng);
      const anchorPx = map.latLngToLayerPoint(anchorLatLng);

      if (isExpanded) {
        // Spiderfy markers radially so every category stamp is clearly visible & clickable
        const radius = group.length <= 3 ? 48 : 58;
        const angleStep = (Math.PI * 2) / group.length;
        const startAngle = -Math.PI / 2;

        // Small center anchor dot
        L.circleMarker(anchorLatLng, {
          radius: 4,
          color: '#242825',
          weight: 1.5,
          fillColor: '#FFFFFF',
          fillOpacity: 1,
          interactive: false,
        }).addTo(layer);

        group.forEach((item, idx) => {
          const angle = startAngle + idx * angleStep;
          const legPoint = L.point(
            anchorPx.x + radius * Math.cos(angle),
            anchorPx.y + radius * Math.sin(angle),
          );
          const legLatLng = map.layerPointToLatLng(legPoint);
          const isSelected = selectedPlace?.id === item.id;
          const meta = CATEGORY_MAP[item.category];

          // Hairline spoke connecting pin to true location
          L.polyline([anchorLatLng, legLatLng], {
            color: meta.color,
            weight: 1.5,
            opacity: 0.78,
            dashArray: '3 3',
            interactive: false,
          }).addTo(layer);

          const icon = L.divIcon({
            className: 'literary-stamp-pin',
            iconSize: [48, 54],
            iconAnchor: [24, 52],
            tooltipAnchor: [0, -46],
            html: createInvertedStampMarkerHtml(item, isSelected, 1, []),
          });

          const spiderMarker = L.marker(legLatLng, {
            icon,
            zIndexOffset: isSelected ? 1000 : 400,
          });

          spiderMarker.bindTooltip(getPlaceTooltipText(item), {
            direction: 'top',
            offset: [0, -46],
            opacity: 1,
            className: 'literary-map-tooltip',
          });

          spiderMarker.on('click', (e) => {
            L.DomEvent.stopPropagation(e);
            setExpandedClusterKey(cluster.key);
            onSelectPlace(item);
          });

          spiderMarker.addTo(layer);
        });
        return;
      }

      // Collapsed cluster stamp marker showing total count & category color indicators
      const primary = group[0];
      const uniqueColors = Array.from(
        new Set(group.map((g) => CATEGORY_MAP[g.category].color)),
      );

      const clusterIcon = L.divIcon({
        className: 'literary-stamp-pin',
        iconSize: [48, 54],
        iconAnchor: [24, 52],
        tooltipAnchor: [0, -46],
        html: createInvertedStampMarkerHtml(
          primary,
          false,
          group.length,
          uniqueColors,
        ),
      });

      const clusterMarker = L.marker(anchorLatLng, {
        icon: clusterIcon,
        zIndexOffset: 250,
      });

      const tooltipNames = group
        .slice(0, 2)
        .map((g) => g.placeName || g.title)
        .join(', ');
      const tooltipSuffix = group.length > 2 ? ` 외 ${group.length - 2}건` : '';
      clusterMarker.bindTooltip(`${tooltipNames}${tooltipSuffix} · 눌러서 펼치기`, {
        direction: 'top',
        offset: [0, -46],
        opacity: 1,
        className: 'literary-map-tooltip',
      });

      clusterMarker.on('click', (e) => {
        L.DomEvent.stopPropagation(e);
        setExpandedClusterKey(cluster.key);
      });

      clusterMarker.addTo(layer);
    });
  }, [places, selectedPlace, zoomVersion, expandedClusterKey, onSelectPlace]);

  // Fit bounds on initial mount, filter changes (when nothing is selected), or explicit "전체 보기" reset
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const isExplicitReset = fitBoundsTrigger !== prevFitTriggerRef.current;
    prevFitTriggerRef.current = fitBoundsTrigger;

    if (selectedPlaceRef.current && hasFittedInitialRef.current && !isExplicitReset) {
      return;
    }

    const mappablePlaces = places.filter(hasCoordinates);
    if (mappablePlaces.length > 1) {
      const bounds = L.latLngBounds(
        mappablePlaces.map((p) => [p.lat, p.lng] as [number, number]),
      );
      map.fitBounds(bounds, {
        padding: [44, 44],
        maxZoom: 14,
        animate: hasFittedInitialRef.current,
      });
    } else if (mappablePlaces.length === 1) {
      map.setView([mappablePlaces[0].lat, mappablePlaces[0].lng], 13, {
        animate: hasFittedInitialRef.current,
      });
    } else {
      map.setView(CHEONAN_CENTER, INITIAL_ZOOM, {
        animate: hasFittedInitialRef.current,
      });
    }

    hasFittedInitialRef.current = true;
  }, [places, fitBoundsTrigger]);

  // Fly to selected place ONLY when it has valid coordinates
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedPlace || !hasCoordinates(selectedPlace)) return;

    map.flyTo(
      [selectedPlace.lat, selectedPlace.lng],
      Math.max(map.getZoom(), 14),
      { duration: 0.65 },
    );
  }, [selectedPlace]);

  return (
    <div className="relative w-full h-full">
      <div
        ref={containerRef}
        className="w-full h-full"
        aria-label="충청남도 천안시 문학지도"
      />
    </div>
  );
};
