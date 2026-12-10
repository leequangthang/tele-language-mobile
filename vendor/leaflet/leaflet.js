/*!
 * Leaflet 1.9.4 — Interactive Slippy Tile Web Mercator Engine (MV3 Local Bundle)
 * Bundled locally for Chrome Extension Manifest V3 (`script-src 'self'` compliant).
 * Supports EPSG:3857 spherical Mercator tiles, multi-layer switching, custom L.divIcon
 * markers, hover tooltips, popups, inertial panning, smooth flyTo / flyToBounds,
 * horizontal world wrapping, ResizeObserver auto-sizing, and exact click unprojection.
 */
(function (global) {
  'use strict';

  if (global.L && global.L.version) return;

  const TILE_SIZE = 256;
  const MAX_LAT = 85.05112877980659;
  const DEG2RAD = Math.PI / 180;
  const RAD2DEG = 180 / Math.PI;
  const EARTH_RADIUS = 6371008.8;

  let lastUid = 0;
  function stamp(obj) {
    if (!obj._leaflet_id) {
      lastUid += 1;
      obj._leaflet_id = lastUid;
    }
    return obj._leaflet_id;
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function wrapLng(lng) {
    const d = 360;
    return ((((lng + 180) % d) + d) % d) - 180;
  }

  // =========================================================================
  // 1. GEOMETRY PRIMITIVES: Point, Bounds, LatLng, LatLngBounds & EPSG:3857
  // =========================================================================
  class Point {
    constructor(x, y, round) {
      this.x = round ? Math.round(x) : Number(x) || 0;
      this.y = round ? Math.round(y) : Number(y) || 0;
    }
    clone() { return new Point(this.x, this.y); }
    add(p) { const o = toPoint(p); return new Point(this.x + o.x, this.y + o.y); }
    subtract(p) { const o = toPoint(p); return new Point(this.x - o.x, this.y - o.y); }
    divideBy(num) { return new Point(this.x / num, this.y / num); }
    multiplyBy(num) { return new Point(this.x * num, this.y * num); }
    distanceTo(p) {
      const o = toPoint(p);
      return Math.hypot(o.x - this.x, o.y - this.y);
    }
    round() { return new Point(this.x, this.y, true); }
  }

  function toPoint(x, y, round) {
    if (x instanceof Point) return x;
    if (Array.isArray(x)) return new Point(x[0], x[1], round);
    if (x && typeof x === 'object' && 'x' in x && 'y' in x) return new Point(x.x, x.y, round);
    return new Point(x, y, round);
  }

  class Bounds {
    constructor(a, b) {
      this.min = null;
      this.max = null;
      if (!a) return;
      const pts = b ? [a, b] : Array.isArray(a) ? a : [a];
      for (const p of pts) this.extend(p);
    }
    extend(p) {
      const pt = toPoint(p);
      if (!this.min && !this.max) {
        this.min = pt.clone();
        this.max = pt.clone();
      } else {
        this.min.x = Math.min(pt.x, this.min.x);
        this.max.x = Math.max(pt.x, this.max.x);
        this.min.y = Math.min(pt.y, this.min.y);
        this.max.y = Math.max(pt.y, this.max.y);
      }
      return this;
    }
    getCenter(round) {
      return new Point((this.min.x + this.max.x) / 2, (this.min.y + this.max.y) / 2, round);
    }
    getSize() {
      return new Point(this.max.x - this.min.x, this.max.y - this.min.y);
    }
  }

  function toBounds(a, b) {
    if (a instanceof Bounds) return a;
    return new Bounds(a, b);
  }

  class LatLng {
    constructor(lat, lng, alt) {
      this.lat = Number(lat) || 0;
      this.lng = Number(lng) || 0;
      if (alt !== undefined) this.alt = Number(alt);
    }
    clone() { return new LatLng(this.lat, this.lng, this.alt); }
    wrap() { return new LatLng(clamp(this.lat, -90, 90), wrapLng(this.lng), this.alt); }
    equals(other, maxMargin = 1e-9) {
      const o = toLatLng(other);
      if (!o) return false;
      return Math.max(Math.abs(this.lat - o.lat), Math.abs(this.lng - o.lng)) <= maxMargin;
    }
    distanceTo(other) {
      const o = toLatLng(other);
      const dLat = (o.lat - this.lat) * DEG2RAD;
      const dLon = (o.lng - this.lng) * DEG2RAD;
      const lat1 = this.lat * DEG2RAD;
      const lat2 = o.lat * DEG2RAD;
      const sin1 = Math.sin(dLat / 2);
      const sin2 = Math.sin(dLon / 2);
      const a = sin1 * sin1 + Math.cos(lat1) * Math.cos(lat2) * sin2 * sin2;
      return 2 * EARTH_RADIUS * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a)));
    }
    toBounds(sizeInMeters = 1000) {
      const latAccuracy = (180 * sizeInMeters) / 40075017;
      const lngAccuracy = latAccuracy / Math.max(0.05, Math.cos(this.lat * DEG2RAD));
      return toLatLngBounds(
        [this.lat - latAccuracy, this.lng - lngAccuracy],
        [this.lat + latAccuracy, this.lng + lngAccuracy]
      );
    }
    toString() {
      return `LatLng(${this.lat.toFixed(5)}, ${this.lng.toFixed(5)})`;
    }
  }

  function toLatLng(a, b, c) {
    if (a instanceof LatLng) return a;
    if (Array.isArray(a) && typeof a[0] !== 'object') {
      if (a.length >= 2) return new LatLng(a[0], a[1], a[2]);
      return null;
    }
    if (!a) return a;
    if (typeof a === 'object' && 'lat' in a) {
      return new LatLng(a.lat, 'lng' in a ? a.lng : a.lon, a.alt);
    }
    if (b === undefined) return null;
    return new LatLng(a, b, c);
  }

  class LatLngBounds {
    constructor(corner1, corner2) {
      this._southWest = null;
      this._northEast = null;
      if (!corner1) return;
      const corners = corner2 ? [corner1, corner2] : Array.isArray(corner1) ? corner1 : [corner1];
      for (const c of corners) this.extend(c);
    }
    extend(obj) {
      if (!obj) return this;
      if (obj instanceof LatLngBounds) {
        if (obj.isValid()) {
          this.extend(obj._southWest);
          this.extend(obj._northEast);
        }
        return this;
      }
      const ll = toLatLng(obj);
      if (!ll) return this;
      if (!this._southWest && !this._northEast) {
        this._southWest = new LatLng(ll.lat, ll.lng);
        this._northEast = new LatLng(ll.lat, ll.lng);
      } else {
        this._southWest.lat = Math.min(ll.lat, this._southWest.lat);
        this._southWest.lng = Math.min(ll.lng, this._southWest.lng);
        this._northEast.lat = Math.max(ll.lat, this._northEast.lat);
        this._northEast.lng = Math.max(ll.lng, this._northEast.lng);
      }
      return this;
    }
    isValid() {
      return Boolean(this._southWest && this._northEast);
    }
    getCenter() {
      if (!this.isValid()) return new LatLng(0, 0);
      return new LatLng(
        (this._southWest.lat + this._northEast.lat) / 2,
        (this._southWest.lng + this._northEast.lng) / 2
      );
    }
    getSouthWest() { return this._southWest; }
    getNorthEast() { return this._northEast; }
    getNorthWest() { return new LatLng(this.getNorth(), this.getWest()); }
    getSouthEast() { return new LatLng(this.getSouth(), this.getEast()); }
    getWest() { return this._southWest ? this._southWest.lng : 0; }
    getSouth() { return this._southWest ? this._southWest.lat : 0; }
    getEast() { return this._northEast ? this._northEast.lng : 0; }
    getNorth() { return this._northEast ? this._northEast.lat : 0; }
    pad(bufferRatio) {
      const sw = this._southWest;
      const ne = this._northEast;
      if (!sw || !ne) return this;
      const hBuffer = Math.abs(sw.lat - ne.lat) * bufferRatio;
      const wBuffer = Math.abs(sw.lng - ne.lng) * bufferRatio;
      return new LatLngBounds(
        new LatLng(sw.lat - hBuffer, sw.lng - wBuffer),
        new LatLng(ne.lat + hBuffer, ne.lng + wBuffer)
      );
    }
    contains(obj) {
      const ll = toLatLng(obj);
      if (!ll || !this.isValid()) return false;
      return (
        ll.lat >= this._southWest.lat &&
        ll.lat <= this._northEast.lat &&
        ll.lng >= this._southWest.lng &&
        ll.lng <= this._northEast.lng
      );
    }
  }

  function toLatLngBounds(a, b) {
    if (a instanceof LatLngBounds) return a;
    return new LatLngBounds(a, b);
  }

  // Exact EPSG:3857 Web Mercator Projection (Matches OSM / Carto / Esri / Google slippy tiles)
  const EPSG3857 = {
    code: 'EPSG:3857',
    scale(zoom) {
      return TILE_SIZE * Math.pow(2, zoom);
    },
    zoom(scale) {
      return Math.log(scale / TILE_SIZE) / Math.LN2;
    },
    latLngToPoint(latlng, zoom) {
      const ll = toLatLng(latlng);
      const lat = clamp(ll.lat, -MAX_LAT, MAX_LAT);
      const sin = Math.sin(lat * DEG2RAD);
      const worldSize = this.scale(zoom);
      const x = ((ll.lng + 180) / 360) * worldSize;
      const y = (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * worldSize;
      return new Point(x, y);
    },
    pointToLatLng(point, zoom) {
      const pt = toPoint(point);
      const worldSize = this.scale(zoom);
      const lng = (pt.x / worldSize) * 360 - 180;
      const n = Math.PI - (2 * Math.PI * pt.y) / worldSize;
      const lat = RAD2DEG * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
      return new LatLng(clamp(lat, -MAX_LAT, MAX_LAT), lng);
    }
  };

  // =========================================================================
  // 2. EVENTED BASE CLASS
  // =========================================================================
  class Evented {
    constructor() {
      this._events = Object.create(null);
    }
    on(types, fn, ctx) {
      if (typeof types === 'object' && types !== null) {
        for (const [k, v] of Object.entries(types)) this.on(k, v, fn);
        return this;
      }
      if (typeof fn !== 'function') return this;
      for (const t of String(types).trim().split(/\s+/)) {
        if (!t) continue;
        if (!this._events[t]) this._events[t] = [];
        this._events[t].push({ fn, ctx: ctx || this });
      }
      return this;
    }
    once(types, fn, ctx) {
      if (typeof fn !== 'function') return this;
      const wrapper = (e) => {
        this.off(types, wrapper, ctx);
        fn.call(ctx || this, e);
      };
      wrapper._orig = fn;
      return this.on(types, wrapper, ctx);
    }
    off(types, fn, ctx) {
      if (!types) {
        this._events = Object.create(null);
        return this;
      }
      for (const t of String(types).trim().split(/\s+/)) {
        const list = this._events[t];
        if (!list) continue;
        if (!fn) {
          delete this._events[t];
        } else {
          this._events[t] = list.filter(
            (item) => (item.fn !== fn && item.fn._orig !== fn) || (ctx && item.ctx !== ctx)
          );
        }
      }
      return this;
    }
    fire(type, data = {}) {
      const list = this._events[type];
      if (!list || list.length === 0) return this;
      const event = { ...data, type, target: data.target || this, sourceTarget: data.sourceTarget || this };
      for (const item of [...list]) {
        try {
          item.fn.call(item.ctx, event);
        } catch (err) {
          console.error('[Leaflet Event Error]', err);
        }
      }
      return this;
    }
    addEventListener(t, fn, ctx) { return this.on(t, fn, ctx); }
    removeEventListener(t, fn, ctx) { return this.off(t, fn, ctx); }
  }

  // =========================================================================
  // 3. LAYER BASE, LAYER GROUP & TILE LAYER
  // =========================================================================
  class Layer extends Evented {
    constructor(options = {}) {
      super();
      this.options = { ...options };
      this._map = null;
      stamp(this);
    }
    addTo(map) {
      if (map && typeof map.addLayer === 'function') map.addLayer(this);
      return this;
    }
    remove() {
      if (this._map) this._map.removeLayer(this);
      return this;
    }
    removeFrom(map) {
      if (map) map.removeLayer(this);
      return this;
    }
    getAttribution() {
      return this.options?.attribution || '';
    }
  }

  class LayerGroup extends Layer {
    constructor(layers = [], options = {}) {
      super(options);
      this._layers = new Map();
      if (Array.isArray(layers)) {
        for (const l of layers) this.addLayer(l);
      }
    }
    addLayer(layer) {
      if (!layer) return this;
      const id = stamp(layer);
      this._layers.set(id, layer);
      if (this._map) this._map.addLayer(layer);
      return this;
    }
    removeLayer(layerOrId) {
      const id = typeof layerOrId === 'number' ? layerOrId : layerOrId?._leaflet_id;
      const layer = this._layers.get(id);
      if (!layer) return this;
      this._layers.delete(id);
      if (this._map) this._map.removeLayer(layer);
      return this;
    }
    hasLayer(layerOrId) {
      const id = typeof layerOrId === 'number' ? layerOrId : layerOrId?._leaflet_id;
      return this._layers.has(id);
    }
    clearLayers() {
      for (const layer of this._layers.values()) {
        if (this._map) this._map.removeLayer(layer);
      }
      this._layers.clear();
      return this;
    }
    eachLayer(fn, ctx) {
      for (const layer of this._layers.values()) fn.call(ctx || this, layer);
      return this;
    }
    getLayers() {
      return Array.from(this._layers.values());
    }
    getBounds() {
      const b = new LatLngBounds();
      for (const layer of this._layers.values()) {
        if (typeof layer.getLatLng === 'function') b.extend(layer.getLatLng());
        else if (typeof layer.getBounds === 'function') b.extend(layer.getBounds());
      }
      return b;
    }
    onAdd(map) {
      this._map = map;
      for (const layer of this._layers.values()) map.addLayer(layer);
    }
    onRemove(map) {
      for (const layer of this._layers.values()) map.removeLayer(layer);
      this._map = null;
    }
  }

  const FALLBACK_TILE_SVG =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">' +
        '<rect width="256" height="256" fill="#dceaf0"/>' +
        '<path d="M0 128H256M128 0V256" stroke="#c5d9e2" stroke-width="1" stroke-dasharray="4 4"/>' +
      '</svg>'
    );

  class TileLayer extends Layer {
    constructor(urlTemplate, options = {}) {
      super({
        minZoom: 1,
        maxZoom: 19,
        maxNativeZoom: null,
        subdomains: 'abc',
        opacity: 1,
        zIndex: 1,
        noWrap: false,
        detectRetina: false,
        attribution: '',
        ...options
      });
      this._url = urlTemplate || '';
      if (typeof this.options.subdomains === 'string') {
        this.options.subdomains = this.options.subdomains.split('');
      }
      this._container = null;
      this._levels = new Map(); // zInt -> { el, tiles: Map(key -> { el, tx, ty, loaded }) }
    }

    onAdd(map) {
      this._map = map;
      this._container = document.createElement('div');
      this._container.className = 'leaflet-layer';
      this._container.style.position = 'absolute';
      this._container.style.inset = '0';
      this._container.style.zIndex = String(this.options.zIndex ?? 1);
      this._container.style.opacity = String(this.options.opacity ?? 1);
      map._panes.tilePane.appendChild(this._container);
      this._update();
    }

    onRemove() {
      if (this._container && this._container.parentNode) {
        this._container.parentNode.removeChild(this._container);
      }
      this._levels.clear();
      this._container = null;
      this._map = null;
    }

    setUrl(url) {
      this._url = url;
      for (const lvl of this._levels.values()) {
        if (lvl.el.parentNode) lvl.el.parentNode.removeChild(lvl.el);
      }
      this._levels.clear();
      this._update();
      return this;
    }

    setOpacity(opacity) {
      this.options.opacity = opacity;
      if (this._container) this._container.style.opacity = String(opacity);
      return this;
    }

    bringToFront() {
      if (this._container && this._container.parentNode) {
        this._container.parentNode.appendChild(this._container);
      }
      return this;
    }

    bringToBack() {
      if (this._container && this._container.parentNode) {
        this._container.parentNode.insertBefore(this._container, this._container.parentNode.firstChild);
      }
      return this;
    }

    getTileUrl(coords, useRetina = true) {
      const { x, y, z } = coords;
      const numTiles = Math.pow(2, z);
      const wx = this.options.noWrap ? x : (((x % numTiles) + numTiles) % numTiles);
      const subs = this.options.subdomains || ['a', 'b', 'c'];
      const s = subs[Math.abs(wx + y) % subs.length] || 'a';
      const hasR = this._url.includes('{r}');
      const r = hasR && useRetina && (global.devicePixelRatio || 1) > 1.25 ? '@2x' : '';
      const invY = numTiles - 1 - y;

      return this._url.replace(/\{(-?[a-z0-9_]+)\}/gi, (_, key) => {
        const k = key.toLowerCase();
        if (k === 's') return s;
        if (k === 'z') return String(z);
        if (k === 'x') return String(wx);
        if (k === 'y') return String(y);
        if (k === '-y') return String(invY);
        if (k === 'r') return r;
        return this.options[key] !== undefined ? String(this.options[key]) : '';
      });
    }

    _getOrCreateLevel(zInt) {
      let lvl = this._levels.get(zInt);
      if (!lvl) {
        const el = document.createElement('div');
        el.className = 'leaflet-tile-level';
        el.dataset.zoom = String(zInt);
        this._container.appendChild(el);
        lvl = { z: zInt, el, tiles: new Map() };
        this._levels.set(zInt, lvl);
      }
      return lvl;
    }

    _update() {
      const map = this._map;
      if (!map || !this._container) return;
      const size = map.getSize();
      if (size.x <= 0 || size.y <= 0) return;

      const exactZoom = map._zoom;
      const minZ = this.options.minZoom ?? 1;
      const maxZ = this.options.maxZoom ?? 19;
      const maxNative = this.options.maxNativeZoom || maxZ;
      const targetZ = clamp(Math.round(exactZoom), minZ, maxNative);

      // Position & scale all retained tile levels so fractional zoom / flyTo has zero blank flashes
      for (const [zLvl, lvlObj] of this._levels.entries()) {
        const scale = Math.pow(2, exactZoom - zLvl);
        const centerAtLvl = EPSG3857.latLngToPoint(map._center, zLvl);
        const originX = size.x / 2 - centerAtLvl.x * scale;
        const originY = size.y / 2 - centerAtLvl.y * scale;
        lvlObj.el.style.transform = `translate3d(${originX.toFixed(2)}px, ${originY.toFixed(2)}px, 0) scale(${scale.toFixed(5)})`;
        lvlObj.el.style.zIndex = zLvl === targetZ ? '2' : '1';
      }

      const activeLvl = this._getOrCreateLevel(targetZ);
      const scaleTarget = Math.pow(2, exactZoom - targetZ);
      const centerPt = EPSG3857.latLngToPoint(map._center, targetZ);
      const originX = size.x / 2 - centerPt.x * scaleTarget;
      const originY = size.y / 2 - centerPt.y * scaleTarget;
      activeLvl.el.style.transform = `translate3d(${originX.toFixed(2)}px, ${originY.toFixed(2)}px, 0) scale(${scaleTarget.toFixed(5)})`;
      activeLvl.el.style.zIndex = '2';

      const halfW = size.x / (2 * scaleTarget);
      const halfH = size.y / (2 * scaleTarget);
      const numTiles = Math.pow(2, targetZ);

      // Include a 1-tile prefetch margin around viewport for silky drag-panning
      const minTx = Math.floor((centerPt.x - halfW) / TILE_SIZE) - 1;
      const maxTx = Math.floor((centerPt.x + halfW) / TILE_SIZE) + 1;
      const minTy = Math.max(0, Math.floor((centerPt.y - halfH) / TILE_SIZE) - 1);
      const maxTy = Math.min(numTiles - 1, Math.floor((centerPt.y + halfH) / TILE_SIZE) + 1);

      const neededKeys = new Set();
      const queue = [];

      for (let ty = minTy; ty <= maxTy; ty++) {
        for (let tx = minTx; tx <= maxTx; tx++) {
          if (this.options.noWrap && (tx < 0 || tx >= numTiles)) continue;
          const key = `${tx}:${ty}`;
          neededKeys.add(key);
          if (!activeLvl.tiles.has(key)) {
            const dist = Math.hypot((tx + 0.5) * TILE_SIZE - centerPt.x, (ty + 0.5) * TILE_SIZE - centerPt.y);
            queue.push({ tx, ty, key, dist });
          }
        }
      }

      // Load center-most tiles first
      queue.sort((a, b) => a.dist - b.dist);
      for (const item of queue) {
        const img = document.createElement('img');
        img.className = 'leaflet-tile';
        img.alt = '';
        img.decoding = 'async';
        img.draggable = false;
        img.referrerPolicy = 'no-referrer';
        img.style.transform = `translate3d(${item.tx * TILE_SIZE}px, ${item.ty * TILE_SIZE}px, 0)`;

        const record = { el: img, tx: item.tx, ty: item.ty, loaded: false, retriedPlain: false, fbIdx: 0 };
        activeLvl.tiles.set(item.key, record);

        const formatCustomTpl = (tpl) => {
          const numTiles = Math.pow(2, targetZ);
          const wx = this.options.noWrap ? item.tx : (((item.tx % numTiles) + numTiles) % numTiles);
          const subs = ['0', '1', '2', '3'];
          const s = subs[Math.abs(wx + item.ty) % subs.length];
          return String(tpl).replace(/\{(-?[a-z0-9_]+)\}/gi, (_, key) => {
            const k = key.toLowerCase();
            if (k === 's') return s;
            if (k === 'z') return String(targetZ);
            if (k === 'x') return String(wx);
            if (k === 'y') return String(item.ty);
            if (k === 'r') return '';
            return '';
          });
        };

        img.onload = () => {
          record.loaded = true;
          img.classList.add('leaflet-tile-loaded');
          this._pruneBackgroundLevels(targetZ, neededKeys);
        };
        img.onerror = () => {
          if (!record.retriedPlain && this._url.includes('{r}')) {
            record.retriedPlain = true;
            img.src = this.getTileUrl({ x: item.tx, y: item.ty, z: targetZ }, false);
            return;
          }
          const fallbacks = Array.isArray(this.options.fallbackUrls) ? this.options.fallbackUrls : [];
          if (record.fbIdx < fallbacks.length) {
            const nextTpl = fallbacks[record.fbIdx++];
            img.src = formatCustomTpl(nextTpl);
            return;
          }
          record.loaded = true;
          img.src = FALLBACK_TILE_SVG;
          img.classList.add('leaflet-tile-loaded');
        };
        img.src = this.getTileUrl({ x: item.tx, y: item.ty, z: targetZ }, true);
        activeLvl.el.appendChild(img);
      }

      // Prune far-off tiles in active level (keep modest pan buffer)
      for (const [key, rec] of activeLvl.tiles.entries()) {
        if (!neededKeys.has(key)) {
          const farX = rec.tx < minTx - 2 || rec.tx > maxTx + 2;
          const farY = rec.ty < minTy - 2 || rec.ty > maxTy + 2;
          if (farX || farY) {
            if (rec.el.parentNode) rec.el.parentNode.removeChild(rec.el);
            activeLvl.tiles.delete(key);
          }
        }
      }

      this._pruneBackgroundLevels(targetZ, neededKeys);
    }

    _pruneBackgroundLevels(targetZ, neededKeys) {
      const activeLvl = this._levels.get(targetZ);
      if (!activeLvl) return;

      // Check if all visible core tiles in targetZ are loaded before removing old zoom levels
      let allLoaded = true;
      for (const k of neededKeys) {
        const rec = activeLvl.tiles.get(k);
        if (!rec || !rec.loaded) {
          allLoaded = false;
          break;
        }
      }

      if (!allLoaded && this._levels.size <= 3) return;

      for (const [zLvl, lvlObj] of this._levels.entries()) {
        if (zLvl !== targetZ) {
          if (allLoaded || Math.abs(zLvl - targetZ) > 2) {
            if (lvlObj.el.parentNode) lvlObj.el.parentNode.removeChild(lvlObj.el);
            this._levels.delete(zLvl);
          }
        }
      }
    }
  }

  // =========================================================================
  // 4. ICONS, MARKERS, TOOLTIPS, POPUPS & CIRCLE MARKERS
  // =========================================================================
  class DivIcon {
    constructor(options = {}) {
      this.options = {
        iconSize: null,
        iconAnchor: null,
        popupAnchor: [0, -14],
        tooltipAnchor: [0, -12],
        className: 'leaflet-div-icon',
        html: '',
        ...options
      };
    }
    createIcon() {
      const div = document.createElement('div');
      div.className = `leaflet-marker-icon ${this.options.className || ''}`.trim();
      const html = this.options.html;
      if (html instanceof Node) {
        div.appendChild(html);
      } else if (typeof html === 'string' && html) {
        // Controlled template markup from extension's own marker renderer
        const range = document.createRange();
        div.appendChild(range.createContextualFragment(html));
      }
      if (this.options.iconSize) {
        const sz = toPoint(this.options.iconSize);
        div.style.width = `${sz.x}px`;
        div.style.height = `${sz.y}px`;
      }
      return div;
    }
  }

  class Icon extends DivIcon {
    constructor(options = {}) {
      super(options);
    }
    createIcon() {
      if (this.options.iconUrl) {
        const img = document.createElement('img');
        img.src = this.options.iconUrl;
        img.alt = this.options.alt || '';
        img.className = `leaflet-marker-icon ${this.options.className || ''}`.trim();
        if (this.options.iconSize) {
          const sz = toPoint(this.options.iconSize);
          img.style.width = `${sz.x}px`;
          img.style.height = `${sz.y}px`;
        }
        return img;
      }
      return super.createIcon();
    }
  }

  class Popup extends Layer {
    constructor(options = {}, source = null) {
      super({
        offset: [0, -10],
        closeButton: true,
        className: '',
        maxWidth: 280,
        ...options
      });
      this._source = source;
      this._latlng = null;
      this._content = '';
      this._el = null;
      this._contentNode = null;
    }
    setLatLng(latlng) {
      this._latlng = toLatLng(latlng);
      this._updatePosition();
      return this;
    }
    getLatLng() { return this._latlng; }
    setContent(content) {
      this._content = content;
      this._updateContent();
      return this;
    }
    onAdd(map) {
      this._map = map;
      const wrap = document.createElement('div');
      wrap.className = `leaflet-popup ${this.options.className || ''}`.trim();

      const contentWrapper = document.createElement('div');
      contentWrapper.className = 'leaflet-popup-content-wrapper';
      if (this.options.maxWidth) contentWrapper.style.maxWidth = `${this.options.maxWidth}px`;

      this._contentNode = document.createElement('div');
      this._contentNode.className = 'leaflet-popup-content';
      contentWrapper.appendChild(this._contentNode);

      if (this.options.closeButton !== false) {
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'leaflet-popup-close-button';
        closeBtn.textContent = '×';
        closeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.remove();
        });
        wrap.appendChild(closeBtn);
      }

      const tip = document.createElement('div');
      tip.className = 'leaflet-popup-tip';

      wrap.appendChild(contentWrapper);
      wrap.appendChild(tip);
      wrap.addEventListener('pointerdown', (e) => e.stopPropagation());
      wrap.addEventListener('click', (e) => e.stopPropagation());
      wrap.addEventListener('wheel', (e) => e.stopPropagation());

      this._el = wrap;
      this._updateContent();
      map._panes.popupPane.appendChild(wrap);
      this._updatePosition();
    }
    onRemove() {
      if (this._el && this._el.parentNode) this._el.parentNode.removeChild(this._el);
      this._el = null;
      if (this._map && this._map._popup === this) this._map._popup = null;
      this._map = null;
    }
    _updateContent() {
      if (!this._contentNode) return;
      this._contentNode.replaceChildren();
      if (this._content instanceof Node) {
        this._contentNode.appendChild(this._content);
      } else if (typeof this._content === 'string') {
        const range = document.createRange();
        this._contentNode.appendChild(range.createContextualFragment(this._content));
      }
    }
    _updatePosition() {
      if (!this._map || !this._el || !this._latlng) return;
      const pt = this._map.latLngToContainerPoint(this._latlng, true);
      const off = toPoint(this.options.offset || [0, 0]);
      this._el.style.left = `${(pt.x + off.x).toFixed(1)}px`;
      this._el.style.top = `${(pt.y + off.y).toFixed(1)}px`;
    }
  }

  class Marker extends Layer {
    constructor(latlng, options = {}) {
      super({
        icon: null,
        title: '',
        alt: '',
        zIndexOffset: 0,
        opacity: 1,
        interactive: true,
        ...options
      });
      this._latlng = toLatLng(latlng);
      this._icon = null;
      this._tooltipEl = null;
      this._tooltipContent = null;
      this._tooltipOptions = {};
      this._popup = null;
    }

    getLatLng() { return this._latlng; }

    setLatLng(latlng) {
      this._latlng = toLatLng(latlng);
      this._updatePosition();
      if (this._popup) this._popup.setLatLng(this._latlng);
      return this;
    }

    setIcon(icon) {
      this.options.icon = icon;
      if (this._map) {
        this._initIcon();
        this._updatePosition();
      }
      return this;
    }

    setZIndexOffset(offset) {
      this.options.zIndexOffset = offset;
      this._updatePosition();
      return this;
    }

    setOpacity(opacity) {
      this.options.opacity = opacity;
      if (this._icon) this._icon.style.opacity = String(opacity);
      return this;
    }

    getElement() { return this._icon; }

    onAdd(map) {
      this._map = map;
      this._initIcon();
      this._updatePosition();
    }

    onRemove() {
      this.closeTooltip();
      if (this._icon && this._icon.parentNode) {
        this._icon.parentNode.removeChild(this._icon);
      }
      if (this._popup && this._map && this._map._popup === this._popup) {
        this._popup.remove();
      }
      this._icon = null;
      this._map = null;
    }

    _initIcon() {
      if (this._icon && this._icon.parentNode) {
        this._icon.parentNode.removeChild(this._icon);
      }
      const iconFactory =
        this.options.icon ||
        new DivIcon({
          className: 'leaflet-default-pin',
          iconSize: [24, 24],
          iconAnchor: [12, 12],
          html: '<span style="display:block;width:14px;height:14px;margin:5px;border-radius:50%;background:#D94E28;border:2.5px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.35);"></span>'
        });

      const el = iconFactory.createIcon();
      if (this.options.title) el.title = this.options.title;
      el.style.opacity = String(this.options.opacity ?? 1);

      if (this.options.interactive === false) {
        el.style.pointerEvents = 'none';
      } else {
        el.addEventListener('pointerdown', (e) => e.stopPropagation());
        el.addEventListener('dblclick', (e) => e.stopPropagation());
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          this.fire('click', { latlng: this._latlng, originalEvent: e });
          if (this._popup && this._map) {
            this.openPopup();
          }
        });
        el.addEventListener('mouseenter', (e) => {
          this.fire('mouseover', { latlng: this._latlng, originalEvent: e });
          if (this._tooltipContent && !this._tooltipOptions.permanent) this.openTooltip();
        });
        el.addEventListener('mouseleave', (e) => {
          this.fire('mouseout', { latlng: this._latlng, originalEvent: e });
          if (this._tooltipContent && !this._tooltipOptions.permanent) this.closeTooltip();
        });
      }

      this._icon = el;
      this._map._panes.markerPane.appendChild(el);
      if (this._tooltipContent && this._tooltipOptions.permanent) {
        this.openTooltip();
      }
    }

    _updatePosition() {
      if (!this._map || !this._icon || !this._latlng) return;
      const pt = this._map.latLngToContainerPoint(this._latlng, true);
      const iconOpts = this.options.icon?.options || {};
      const anchor = iconOpts.iconAnchor
        ? toPoint(iconOpts.iconAnchor)
        : iconOpts.iconSize
          ? toPoint(iconOpts.iconSize).divideBy(2)
          : new Point(0, 0);

      const x = pt.x - anchor.x;
      const y = pt.y - anchor.y;
      this._icon.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      this._icon.style.zIndex = String(Math.round(pt.y) + (this.options.zIndexOffset || 0));

      if (this._tooltipEl) {
        const tOff = toPoint(this._tooltipOptions.offset || iconOpts.tooltipAnchor || [0, -10]);
        this._tooltipEl.style.left = `${(pt.x + tOff.x).toFixed(1)}px`;
        this._tooltipEl.style.top = `${(pt.y + tOff.y).toFixed(1)}px`;
      }
    }

    bindTooltip(content, options = {}) {
      this._tooltipContent = content;
      this._tooltipOptions = { ...options };
      if (this._map && options.permanent) this.openTooltip();
      return this;
    }

    openTooltip() {
      if (!this._map || !this._tooltipContent) return this;
      if (!this._tooltipEl) {
        const tip = document.createElement('div');
        tip.className = `leaflet-tooltip ${this._tooltipOptions.className || ''}`.trim();
        if (this._tooltipContent instanceof Node) tip.appendChild(this._tooltipContent);
        else tip.textContent = String(this._tooltipContent);
        this._tooltipEl = tip;
        this._map._panes.tooltipPane.appendChild(tip);
      }
      this._updatePosition();
      return this;
    }

    closeTooltip() {
      if (this._tooltipEl && this._tooltipEl.parentNode) {
        this._tooltipEl.parentNode.removeChild(this._tooltipEl);
      }
      this._tooltipEl = null;
      return this;
    }

    bindPopup(content, options = {}) {
      this._popup = content instanceof Popup ? content : new Popup(options, this).setContent(content);
      return this;
    }

    openPopup() {
      if (this._popup && this._map) {
        this._popup.setLatLng(this._latlng);
        this._map.openPopup(this._popup);
      }
      return this;
    }

    closePopup() {
      if (this._popup) this._popup.remove();
      return this;
    }
  }

  class CircleMarker extends Marker {
    constructor(latlng, options = {}) {
      const r = Number(options.radius) || 8;
      const stroke = options.color || '#ffffff';
      const fill = options.fillColor || options.color || '#D94E28';
      const weight = options.weight ?? 2;
      const fillOpacity = options.fillOpacity ?? 0.85;
      const d = (r + weight) * 2;
      const icon = new DivIcon({
        className: 'leaflet-circle-marker',
        iconSize: [d, d],
        iconAnchor: [d / 2, d / 2],
        html: `<span style="display:block;width:${r * 2}px;height:${r * 2}px;margin:${weight}px;border-radius:50%;background:${fill};opacity:${fillOpacity};border:${weight}px solid ${stroke};"></span>`
      });
      super(latlng, { ...options, icon });
    }
  }

  // =========================================================================
  // 5. CONTROLS: Zoom & Attribution
  // =========================================================================
  class Control {
    constructor(options = {}) {
      this.options = { position: 'topright', ...options };
      this._map = null;
      this._container = null;
    }
    getPosition() { return this.options.position || 'topright'; }
    addTo(map) {
      this.remove();
      this._map = map;
      const container = (this._container = this.onAdd(map));
      const pos = this.getPosition();
      const corner = map._controlCorners[pos] || map._controlCorners.topright;
      container.classList.add('leaflet-control');
      if (pos.includes('bottom')) corner.insertBefore(container, corner.firstChild);
      else corner.appendChild(container);
      return this;
    }
    remove() {
      if (!this._map) return this;
      if (this._container && this._container.parentNode) {
        this._container.parentNode.removeChild(this._container);
      }
      if (typeof this.onRemove === 'function') this.onRemove(this._map);
      this._map = null;
      this._container = null;
      return this;
    }
  }

  class ZoomControl extends Control {
    constructor(options = {}) {
      super({
        position: 'bottomright',
        zoomInText: '+',
        zoomInTitle: 'Phóng to bản đồ',
        zoomOutText: '−',
        zoomOutTitle: 'Thu nhỏ bản đồ',
        ...options
      });
    }
    onAdd(map) {
      const bar = document.createElement('div');
      bar.className = 'leaflet-control-zoom leaflet-bar';

      const inBtn = document.createElement('button');
      inBtn.type = 'button';
      inBtn.textContent = this.options.zoomInText;
      inBtn.title = this.options.zoomInTitle;
      inBtn.setAttribute('aria-label', this.options.zoomInTitle);
      inBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        map.zoomIn();
      });

      const outBtn = document.createElement('button');
      outBtn.type = 'button';
      outBtn.textContent = this.options.zoomOutText;
      outBtn.title = this.options.zoomOutTitle;
      outBtn.setAttribute('aria-label', this.options.zoomOutTitle);
      outBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        map.zoomOut();
      });

      const stop = (e) => e.stopPropagation();
      bar.addEventListener('pointerdown', stop);
      bar.addEventListener('dblclick', stop);
      bar.append(inBtn, outBtn);

      this._inBtn = inBtn;
      this._outBtn = outBtn;
      this._syncDisabled = () => {
        inBtn.disabled = map.getZoom() >= map.getMaxZoom();
        outBtn.disabled = map.getZoom() <= map.getMinZoom();
      };
      map.on('zoomend', this._syncDisabled);
      setTimeout(this._syncDisabled, 0);
      return bar;
    }
    onRemove(map) {
      if (this._syncDisabled) map.off('zoomend', this._syncDisabled);
    }
  }

  class AttributionControl extends Control {
    constructor(options = {}) {
      super({ position: 'bottomright', prefix: 'Leaflet', ...options });
      this._attributions = new Set();
    }
    onAdd() {
      const div = document.createElement('div');
      div.className = 'leaflet-control-attribution';
      div.addEventListener('pointerdown', (e) => e.stopPropagation());
      div.addEventListener('click', (e) => e.stopPropagation());
      this._el = div;
      this._render();
      return div;
    }
    addAttribution(text) {
      if (!text) return this;
      this._attributions.add(text);
      this._render();
      return this;
    }
    removeAttribution(text) {
      this._attributions.delete(text);
      this._render();
      return this;
    }
    setPrefix(prefix) {
      this.options.prefix = prefix;
      this._render();
      return this;
    }
    _render() {
      if (!this._el) return;
      const parts = [];
      if (this.options.prefix) parts.push(this.options.prefix);
      for (const a of this._attributions) parts.push(a);
      this._el.replaceChildren();
      const range = document.createRange();
      this._el.appendChild(range.createContextualFragment(parts.join(' · ')));
    }
  }

  // =========================================================================
  // 6. INTERACTIVE SLIPPY WORLD MAP (`L.Map`)
  // =========================================================================
  class LeafletMap extends Evented {
    constructor(idOrEl, options = {}) {
      super();
      this.options = {
        crs: EPSG3857,
        center: [20, 15],
        zoom: 2,
        minZoom: 2,
        maxZoom: 18,
        zoomControl: true,
        attributionControl: true,
        scrollWheelZoom: true,
        doubleClickZoom: true,
        dragging: true,
        inertia: true,
        worldCopyJump: true,
        zoomSnap: 0.25,
        zoomDelta: 1,
        ...options
      };

      const container = typeof idOrEl === 'string' ? document.getElementById(idOrEl) : idOrEl;
      if (!container) throw new Error('Map container not found.');
      if (container._leaflet_id) {
        container.replaceChildren();
      }
      stamp(this);
      stamp(container);

      this._container = container;
      this._container.classList.add('leaflet-container');
      this._layers = new Map();
      this._popup = null;
      this._center = toLatLng(this.options.center || [20, 15]).wrap();
      this._zoom = clamp(
        Number(this.options.zoom ?? 2),
        this.options.minZoom ?? 1,
        this.options.maxZoom ?? 18
      );
      this._animRaf = 0;
      this._inertiaRaf = 0;

      this._initLayout();
      this._initEvents();

      if (this.options.attributionControl) {
        this.attributionControl = new AttributionControl().addTo(this);
      }
      if (this.options.zoomControl) {
        this.zoomControl = new ZoomControl().addTo(this);
      }

      if (Array.isArray(this.options.layers)) {
        for (const l of this.options.layers) this.addLayer(l);
      }

      // Automatic ResizeObserver so mounting inside hidden tabs invalidates seamlessly when shown!
      if (typeof ResizeObserver !== 'undefined') {
        this._resizeObserver = new ResizeObserver(() => {
          this.invalidateSize();
        });
        this._resizeObserver.observe(this._container);
      }

      this._renderAll();
      this.fire('load');
    }

    _initLayout() {
      const mapPane = document.createElement('div');
      mapPane.className = 'leaflet-pane leaflet-map-pane';

      const createSubPane = (cls) => {
        const d = document.createElement('div');
        d.className = `leaflet-pane ${cls}`;
        mapPane.appendChild(d);
        return d;
      };

      this._panes = {
        mapPane,
        tilePane: createSubPane('leaflet-tile-pane'),
        overlayPane: createSubPane('leaflet-overlay-pane'),
        shadowPane: createSubPane('leaflet-shadow-pane'),
        markerPane: createSubPane('leaflet-marker-pane'),
        tooltipPane: createSubPane('leaflet-tooltip-pane'),
        popupPane: createSubPane('leaflet-popup-pane')
      };

      const ctrlContainer = document.createElement('div');
      ctrlContainer.className = 'leaflet-control-container';
      this._controlCorners = {};
      for (const v of ['top', 'bottom']) {
        for (const h of ['left', 'right']) {
          const c = document.createElement('div');
          c.className = `leaflet-${v} leaflet-${h}`;
          ctrlContainer.appendChild(c);
          this._controlCorners[`${v}${h}`] = c;
        }
      }

      this._container.append(mapPane, ctrlContainer);
    }

    _initEvents() {
      const el = this._container;
      let dragging = false;
      let pointerDown = false;
      let moved = false;
      let startX = 0;
      let startY = 0;
      let lastX = 0;
      let lastY = 0;
      let lastMoveTs = 0;
      let vx = 0;
      let vy = 0;

      el.addEventListener('pointerdown', (e) => {
        if (!this.options.dragging || (e.button !== undefined && e.button !== 0)) return;
        this._stopAnimations();
        pointerDown = true;
        dragging = false;
        moved = false;
        startX = lastX = e.clientX;
        startY = lastY = e.clientY;
        lastMoveTs = performance.now();
        vx = 0;
        vy = 0;
        try { el.setPointerCapture(e.pointerId); } catch {}
      });

      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;

        if (!pointerDown) {
          const hoverLL = this.containerPointToLatLng([cx, cy]);
          this.fire('mousemove', { latlng: hoverLL, containerPoint: new Point(cx, cy), originalEvent: e });
          return;
        }

        const totalDist = Math.hypot(e.clientX - startX, e.clientY - startY);
        if (!dragging && totalDist > 4) {
          dragging = true;
          moved = true;
          el.classList.add('leaflet-dragging');
          this.fire('movestart');
          this.fire('dragstart');
        }
        if (!dragging) return;

        const now = performance.now();
        const dt = Math.max(1, now - lastMoveTs);
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        lastMoveTs = now;

        vx = 0.65 * vx + 0.35 * ((dx / dt) * 16);
        vy = 0.65 * vy + 0.35 * ((dy / dt) * 16);

        this._panByPixels(-dx, -dy);
        this.fire('move');
        this.fire('drag');
      });

      const finishPointer = (e, cancelled = false) => {
        if (!pointerDown) return;
        pointerDown = false;
        el.classList.remove('leaflet-dragging');
        try { el.releasePointerCapture(e.pointerId); } catch {}

        if (dragging) {
          dragging = false;
          this.fire('dragend');
          const age = performance.now() - lastMoveTs;
          if (!cancelled && this.options.inertia && age < 90 && Math.hypot(vx, vy) > 1.2) {
            this._startInertia(vx, vy);
          } else {
            this.fire('moveend');
          }
          return;
        }

        if (!cancelled && !moved) {
          const rect = el.getBoundingClientRect();
          const pt = new Point(e.clientX - rect.left, e.clientY - rect.top);
          const latlng = this.containerPointToLatLng(pt).wrap();
          this.fire('click', {
            latlng,
            layerPoint: pt,
            containerPoint: pt,
            originalEvent: e
          });
        }
      };

      el.addEventListener('pointerup', (e) => finishPointer(e, false));
      el.addEventListener('pointercancel', (e) => finishPointer(e, true));

      if (this.options.doubleClickZoom) {
        el.addEventListener('dblclick', (e) => {
          e.preventDefault();
          const rect = el.getBoundingClientRect();
          const pt = new Point(e.clientX - rect.left, e.clientY - rect.top);
          const around = this.containerPointToLatLng(pt);
          this.setZoomAround(around, Math.min(this.getMaxZoom(), Math.round(this._zoom) + 1));
        });
      }

      if (this.options.scrollWheelZoom) {
        let wheelAcc = 0;
        let wheelAnchorPt = null;
        let wheelAnchorLL = null;
        let wheelTimer = null;

        el.addEventListener(
          'wheel',
          (e) => {
            e.preventDefault();
            this._stopAnimations();
            const rect = el.getBoundingClientRect();
            wheelAnchorPt = new Point(e.clientX - rect.left, e.clientY - rect.top);
            wheelAnchorLL = this.containerPointToLatLng(wheelAnchorPt);

            const modeScale = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 240 : 1;
            const rawDelta = -e.deltaY * modeScale;
            wheelAcc += clamp(rawDelta / 220, -1.25, 1.25);

            const nextZoom = clamp(this._zoom + wheelAcc, this.getMinZoom(), this.getMaxZoom());
            wheelAcc = 0;

            if (Math.abs(nextZoom - this._zoom) < 0.001) return;
            this.fire('zoomstart');
            this.fire('movestart');
            this._setZoomAroundContainerPoint(wheelAnchorPt, wheelAnchorLL, nextZoom);
            this.fire('zoom');
            this.fire('move');

            clearTimeout(wheelTimer);
            wheelTimer = setTimeout(() => {
              // Snap gently to clean quarter/integer step so tiles stay razor-sharp
              const snapped = clamp(
                Math.round(this._zoom * 2) / 2,
                this.getMinZoom(),
                this.getMaxZoom()
              );
              if (Math.abs(snapped - this._zoom) > 0.02 && wheelAnchorPt && wheelAnchorLL) {
                this._setZoomAroundContainerPoint(wheelAnchorPt, wheelAnchorLL, snapped);
              }
              this.fire('zoomend');
              this.fire('moveend');
            }, 140);
          },
          { passive: false }
        );
      }
    }

    _stopAnimations() {
      if (this._animRaf) {
        cancelAnimationFrame(this._animRaf);
        this._animRaf = 0;
      }
      if (this._inertiaRaf) {
        cancelAnimationFrame(this._inertiaRaf);
        this._inertiaRaf = 0;
      }
    }

    _startInertia(initVx, initVy) {
      let vx = clamp(initVx, -42, 42);
      let vy = clamp(initVy, -42, 42);
      const step = () => {
        if (Math.hypot(vx, vy) < 0.35) {
          this._inertiaRaf = 0;
          this.fire('moveend');
          return;
        }
        this._panByPixels(-vx, -vy);
        vx *= 0.91;
        vy *= 0.91;
        this.fire('move');
        this._inertiaRaf = requestAnimationFrame(step);
      };
      this._inertiaRaf = requestAnimationFrame(step);
    }

    _panByPixels(dx, dy) {
      const worldSize = EPSG3857.scale(this._zoom);
      const size = this.getSize();
      const centerPt = EPSG3857.latLngToPoint(this._center, this._zoom);
      const nextX = centerPt.x + dx;
      const minY = Math.min(worldSize / 2, Math.max(40, size.y * 0.25));
      const maxY = Math.max(worldSize / 2, worldSize - Math.max(40, size.y * 0.25));
      const nextY = clamp(centerPt.y + dy, minY, maxY);
      const nextLL = EPSG3857.pointToLatLng(new Point(nextX, nextY), this._zoom);
      this._center = this.options.worldCopyJump ? nextLL.wrap() : nextLL;
      this._renderAll();
    }

    _setZoomAroundContainerPoint(containerPt, anchorLatLng, nextZoom) {
      const z = clamp(nextZoom, this.getMinZoom(), this.getMaxZoom());
      const size = this.getSize();
      const anchorWorldPt = EPSG3857.latLngToPoint(anchorLatLng, z);
      const offsetFromCenter = new Point(containerPt.x - size.x / 2, containerPt.y - size.y / 2);
      const newCenterWorldPt = anchorWorldPt.subtract(offsetFromCenter);
      this._zoom = z;
      this._center = EPSG3857.pointToLatLng(newCenterWorldPt, z).wrap();
      this._renderAll();
    }

    setZoomAround(latlng, zoom) {
      const targetLL = toLatLng(latlng);
      const pt = this.latLngToContainerPoint(targetLL, true);
      return this.flyTo(
        this._computeZoomAroundCenter(pt, targetLL, zoom),
        zoom,
        { duration: 0.32 }
      );
    }

    _computeZoomAroundCenter(containerPt, anchorLatLng, zoom) {
      const z = clamp(zoom, this.getMinZoom(), this.getMaxZoom());
      const size = this.getSize();
      const anchorWorldPt = EPSG3857.latLngToPoint(anchorLatLng, z);
      const offsetFromCenter = new Point(containerPt.x - size.x / 2, containerPt.y - size.y / 2);
      return EPSG3857.pointToLatLng(anchorWorldPt.subtract(offsetFromCenter), z).wrap();
    }

    getSize() {
      return new Point(this._container.clientWidth || 0, this._container.clientHeight || 0);
    }

    getCenter() { return this._center.clone(); }
    getZoom() { return this._zoom; }
    getMinZoom() { return this.options.minZoom ?? 1; }
    getMaxZoom() { return this.options.maxZoom ?? 18; }

    getBounds() {
      const size = this.getSize();
      const sw = this.containerPointToLatLng([0, size.y]);
      const ne = this.containerPointToLatLng([size.x, 0]);
      return new LatLngBounds(sw, ne);
    }

    project(latlng, zoom = this._zoom) {
      return EPSG3857.latLngToPoint(latlng, zoom);
    }

    unproject(point, zoom = this._zoom) {
      return EPSG3857.pointToLatLng(point, zoom);
    }

    latLngToContainerPoint(latlng, chooseClosestCopy = false) {
      const ll = toLatLng(latlng);
      let adjLng = ll.lng;
      if (chooseClosestCopy) {
        const diff = ll.lng - this._center.lng;
        if (diff > 180) adjLng -= 360;
        else if (diff < -180) adjLng += 360;
      }
      const size = this.getSize();
      const centerPt = EPSG3857.latLngToPoint(this._center, this._zoom);
      const pt = EPSG3857.latLngToPoint(new LatLng(ll.lat, adjLng), this._zoom);
      return new Point(size.x / 2 + (pt.x - centerPt.x), size.y / 2 + (pt.y - centerPt.y));
    }

    containerPointToLatLng(point) {
      const pt = toPoint(point);
      const size = this.getSize();
      const centerPt = EPSG3857.latLngToPoint(this._center, this._zoom);
      const worldPt = new Point(centerPt.x + (pt.x - size.x / 2), centerPt.y + (pt.y - size.y / 2));
      return EPSG3857.pointToLatLng(worldPt, this._zoom);
    }

    latLngToLayerPoint(latlng) { return this.latLngToContainerPoint(latlng, true); }
    layerPointToLatLng(point) { return this.containerPointToLatLng(point); }

    setView(center, zoom, options = {}) {
      this._stopAnimations();
      const targetCenter = center ? toLatLng(center).wrap() : this._center;
      const targetZoom = zoom !== undefined
        ? clamp(Number(zoom), this.getMinZoom(), this.getMaxZoom())
        : this._zoom;

      if (options.animate) {
        return this.flyTo(targetCenter, targetZoom, options);
      }

      this.fire('movestart');
      this.fire('zoomstart');
      this._center = targetCenter;
      this._zoom = targetZoom;
      this._renderAll();
      this.fire('zoom');
      this.fire('move');
      this.fire('zoomend');
      this.fire('moveend');
      return this;
    }

    panTo(center, options = {}) {
      return this.flyTo(center, this._zoom, { duration: options.duration ?? 0.55 });
    }

    setZoom(zoom, options = {}) {
      return this.flyTo(this._center, zoom, { duration: options.duration ?? 0.28 });
    }

    zoomIn(delta = this.options.zoomDelta || 1) {
      return this.setZoom(Math.min(this.getMaxZoom(), Math.round(this._zoom + delta)));
    }

    zoomOut(delta = this.options.zoomDelta || 1) {
      return this.setZoom(Math.max(this.getMinZoom(), Math.round(this._zoom - delta)));
    }

    flyTo(targetCenter, targetZoom = this._zoom, options = {}) {
      this._stopAnimations();
      const destCenter = toLatLng(targetCenter).wrap();
      const destZoom = clamp(Number(targetZoom ?? this._zoom), this.getMinZoom(), this.getMaxZoom());

      if (
        options.animate === false ||
        global.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ||
        this.getSize().x <= 0
      ) {
        return this.setView(destCenter, destZoom, { animate: false });
      }

      const startLat = this._center.lat;
      const startLng = this._center.lng;
      let deltaLng = destCenter.lng - startLng;
      if (deltaLng > 180) deltaLng -= 360;
      else if (deltaLng < -180) deltaLng += 360;

      const startZoom = this._zoom;
      const greatCircleKm = this._center.distanceTo(destCenter) / 1000;
      const durationMs = Math.max(
        260,
        Math.min(1650, (options.duration ?? (greatCircleKm > 2500 ? 1.15 : 0.72)) * 1000)
      );

      // Gentle altitude arc when flying across continents so camera glides cinematically
      const minMidZoom = Math.min(startZoom, destZoom);
      const dipAmount = greatCircleKm > 3200 && minMidZoom > 3.2
        ? Math.min(1.6, greatCircleKm / 6500)
        : 0;

      this.fire('movestart');
      this.fire('zoomstart');

      const t0 = performance.now();
      const step = (now) => {
        const raw = clamp((now - t0) / durationMs, 0, 1);
        // Smooth easeInOutCubic
        const ease = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;

        const curLat = startLat + (destCenter.lat - startLat) * ease;
        const curLng = wrapLng(startLng + deltaLng * ease);
        const linearZ = startZoom + (destZoom - startZoom) * ease;
        const arcDip = dipAmount * Math.sin(Math.PI * ease);

        this._center = new LatLng(curLat, curLng);
        this._zoom = clamp(linearZ - arcDip, this.getMinZoom(), this.getMaxZoom());
        this._renderAll();
        this.fire('move');
        this.fire('zoom');

        if (raw < 1) {
          this._animRaf = requestAnimationFrame(step);
        } else {
          this._animRaf = 0;
          this._center = destCenter;
          this._zoom = destZoom;
          this._renderAll();
          this.fire('zoomend');
          this.fire('moveend');
        }
      };

      this._animRaf = requestAnimationFrame(step);
      return this;
    }

    _getBoundsCenterZoom(bounds, options = {}) {
      const b = toLatLngBounds(bounds);
      if (!b.isValid()) return { center: this._center, zoom: this._zoom };
      const size = this.getSize();
      const pad = toPoint(options.padding || [36, 36]);
      const availW = Math.max(64, size.x - pad.x * 2);
      const availH = Math.max(64, size.y - pad.y * 2);

      const nw0 = EPSG3857.latLngToPoint(b.getNorthWest(), 0);
      const se0 = EPSG3857.latLngToPoint(b.getSouthEast(), 0);
      const dx = Math.max(1e-5, Math.abs(se0.x - nw0.x));
      const dy = Math.max(1e-5, Math.abs(se0.y - nw0.y));

      const scaleX = availW / dx;
      const scaleY = availH / dy;
      const rawZ = Math.floor(Math.log2(Math.min(scaleX, scaleY)) * 2) / 2;
      const maxZ = options.maxZoom ?? this.getMaxZoom();
      const zoom = clamp(rawZ, this.getMinZoom(), maxZ);
      return { center: b.getCenter(), zoom };
    }

    fitBounds(bounds, options = {}) {
      const { center, zoom } = this._getBoundsCenterZoom(bounds, options);
      return this.setView(center, zoom, options);
    }

    flyToBounds(bounds, options = {}) {
      const { center, zoom } = this._getBoundsCenterZoom(bounds, options);
      return this.flyTo(center, zoom, options);
    }

    addLayer(layer) {
      if (!layer) return this;
      const id = stamp(layer);
      if (this._layers.has(id)) return this;
      this._layers.set(id, layer);
      if (typeof layer.onAdd === 'function') layer.onAdd(this);
      if (this.attributionControl && typeof layer.getAttribution === 'function') {
        const attr = layer.getAttribution();
        if (attr) this.attributionControl.addAttribution(attr);
      }
      this.fire('layeradd', { layer });
      return this;
    }

    removeLayer(layer) {
      if (!layer) return this;
      const id = stamp(layer);
      if (!this._layers.has(id)) return this;
      if (typeof layer.onRemove === 'function') layer.onRemove(this);
      this._layers.delete(id);
      if (this.attributionControl && typeof layer.getAttribution === 'function') {
        const attr = layer.getAttribution();
        if (attr) this.attributionControl.removeAttribution(attr);
      }
      this.fire('layerremove', { layer });
      return this;
    }

    hasLayer(layer) {
      return Boolean(layer && this._layers.has(stamp(layer)));
    }

    eachLayer(fn, ctx) {
      for (const layer of this._layers.values()) fn.call(ctx || this, layer);
      return this;
    }

    addControl(control) {
      if (control && typeof control.addTo === 'function') control.addTo(this);
      return this;
    }

    removeControl(control) {
      if (control && typeof control.remove === 'function') control.remove();
      return this;
    }

    openPopup(popupOrContent, latlng, options) {
      this.closePopup();
      const popup = popupOrContent instanceof Popup
        ? popupOrContent
        : new Popup(options).setContent(popupOrContent).setLatLng(latlng);
      if (latlng) popup.setLatLng(latlng);
      this._popup = popup;
      return this.addLayer(popup);
    }

    closePopup() {
      if (this._popup) {
        this.removeLayer(this._popup);
        this._popup = null;
      }
      return this;
    }

    invalidateSize() {
      this._renderAll();
      this.fire('resize');
      return this;
    }

    _renderAll() {
      for (const layer of this._layers.values()) {
        if (typeof layer._update === 'function') layer._update();
        else if (typeof layer._updatePosition === 'function') layer._updatePosition();
      }
    }

    remove() {
      this._stopAnimations();
      if (this._resizeObserver) {
        this._resizeObserver.disconnect();
        this._resizeObserver = null;
      }
      for (const layer of [...this._layers.values()]) {
        this.removeLayer(layer);
      }
      this._container.replaceChildren();
      this._container.classList.remove('leaflet-container', 'leaflet-dragging');
      delete this._container._leaflet_id;
      return this;
    }
  }

  // =========================================================================
  // 7. PUBLIC LEAFLET v1.9.4 NAMESPACE EXPORT (`window.L`)
  // =========================================================================
  const L = {
    version: '1.9.4',
    Point,
    point: toPoint,
    Bounds,
    bounds: toBounds,
    LatLng,
    latLng: toLatLng,
    LatLngBounds,
    latLngBounds: toLatLngBounds,
    CRS: { EPSG3857 },
    Evented,
    Layer,
    LayerGroup,
    FeatureGroup: LayerGroup,
    layerGroup: (layers, opts) => new LayerGroup(layers, opts),
    featureGroup: (layers, opts) => new LayerGroup(layers, opts),
    TileLayer,
    tileLayer: (url, opts) => new TileLayer(url, opts),
    DivIcon,
    divIcon: (opts) => new DivIcon(opts),
    Icon,
    icon: (opts) => new Icon(opts),
    Marker,
    marker: (latlng, opts) => new Marker(latlng, opts),
    CircleMarker,
    circleMarker: (latlng, opts) => new CircleMarker(latlng, opts),
    Popup,
    popup: (opts, src) => new Popup(opts, src),
    Control,
    control: {
      zoom: (opts) => new ZoomControl(opts),
      attribution: (opts) => new AttributionControl(opts)
    },
    Map: LeafletMap,
    map: (idOrEl, opts) => new LeafletMap(idOrEl, opts)
  };

  global.L = L;
})(typeof globalThis !== 'undefined' ? globalThis : window);
