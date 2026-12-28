export function initMap() {
  const target = document.getElementById('serviceMap');
  if (!target || typeof L === 'undefined') return;

  const styles = getComputedStyle(document.documentElement);
  const green = styles.getPropertyValue('--green').trim();
  const greenLight = styles.getPropertyValue('--green-light').trim();

  const map = L.map(target, {
    zoomControl: true,
    scrollWheelZoom: false,
    dragging: true,
    attributionControl: true
  });

  // OpenStreetMap's standard tiles need no API key; map.css darkens them
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    className: 'map-tiles-dark',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  }).addTo(map);

  const style = {
    color: greenLight,
    weight: 2,
    opacity: 1,
    fillColor: green,
    fillOpacity: 0.26
  };

  const primary = L.polygon([
    [41.36, -74.69],
    [41.00, -73.90],
    [40.50, -74.25],
    [40.45, -74.00],
    [39.75, -74.10],
    [39.40, -74.40],
    [38.93, -74.90],
    [39.35, -75.55],
    [39.65, -75.55],
    [39.85, -75.40],
    [40.10, -74.75],
    [40.60, -75.15],
    [40.85, -75.10]
  ], style).addTo(map);

  // Northeast Philadelphia plus Bensalem, Bristol and Levittown
  const philly = L.polygon([
    [39.98, -75.09],
    [40.07, -75.11],
    [40.14, -75.02],
    [40.20, -74.88],
    [40.15, -74.80],
    [40.08, -74.86],
    [40.03, -75.00]
  ], style).addTo(map);

  function label(latlng, text, transform = 'translate(-50%, -50%)') {
    L.marker(latlng, {
      icon: L.divIcon({
        className: '',
        html: `<div class="area-label" style="transform:${transform}"><span class="area-label-dot"></span>${text}</div>`,
        iconSize: null,
        iconAnchor: null
      })
    }).addTo(map);
  }

  label([40.80, -74.60], 'New Jersey');
  label([40.09, -75.12], 'NE Philly', 'translate(-100%, -50%)');

  map.fitBounds(primary.getBounds().extend(philly.getBounds()).pad(0.12));
  setTimeout(() => map.invalidateSize(), 250);
}
