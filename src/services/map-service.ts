import { Injectable, OnDestroy } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import mapboxgl, { LngLatLike, Map, Marker } from 'mapbox-gl';
import { MarkerDTO } from '../app/models/marker-dto';

@Injectable({
  providedIn: 'root',
})
export class MapService implements OnDestroy {

  private map?: Map;
  private markers: Marker[] = [];
  private destroy$ = new Subject<void>();

  private readonly MAPBOX_TOKEN = 'COPIAR_TOKEN_AQUI';

  constructor() {
    mapboxgl.accessToken = this.MAPBOX_TOKEN;
  }

  public create(containerId: string, options?: { lng: number; lat: number; zoom: number }): void {
    this.map = new mapboxgl.Map({
      container: containerId,
      style: 'mapbox://styles/mapbox/streets-v11',
      center: [options?.lng ?? -75.6727, options?.lat ?? 4.5373],
      zoom: options?.zoom ?? 13,
      pitch: 45,
    });

    this.map.addControl(new mapboxgl.NavigationControl());
    this.map.addControl(
      new mapboxgl.GeolocateControl({
        positionOptions: { enableHighAccuracy: true },
        trackUserLocation: true,
      })
    );
  }

  public clearMarkers(): void {
    this.markers.forEach((m) => m.remove());
    this.markers = [];
  }

  public addMarker(): Observable<mapboxgl.LngLat> {
    return new Observable((observer) => {
      if (!this.map) {
        observer.error('Mapa no inicializado');
        return;
      }

      const onClick = (e: mapboxgl.MapMouseEvent) => {
        this.clearMarkers();

        const marker = new mapboxgl.Marker({ color: 'red' })
          .setLngLat(e.lngLat)
          .addTo(this.map!);

        this.markers.push(marker);
        observer.next(marker.getLngLat());
      };

      this.map.on('click', onClick);

      return () => this.map?.off('click', onClick);
    });
  }

  public drawMarkers(places: MarkerDTO[]): void {
    if (!this.map) return;

    this.clearMarkers();

    places.forEach(({ title, photoUrl, location }) => {
      const popup = new mapboxgl.Popup().setHTML(`
        <strong>${title}</strong>
        <div>
          <img src="${photoUrl}" style="width: 120px; border-radius: 8px; margin-top: 6px;">
        </div>
      `);
      const marker = new mapboxgl.Marker({ color: 'red' })
        .setLngLat([location.longitude, location.latitude])
        .setPopup(popup)
        .addTo(this.map!);

      this.markers.push(marker);
    });
  }

  public get mapInstance(): Map | undefined {
    return this.map;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();

    if (this.map) {
      this.map.remove();
      this.map = undefined;
    }
  }
}
