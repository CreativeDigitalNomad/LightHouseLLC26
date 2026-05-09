"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getGoogleMapsLoader, placeToAddress, type AddressParts } from "@/lib/google";

type Variant = "hero" | "compact" | "card";

export default function AddressForm({
  variant = "hero",
  onSelected,
}: {
  variant?: Variant;
  /** If provided, the parent handles next steps. Otherwise we route to /find-my-path. */
  onSelected?: (address: AddressParts) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markerRef = useRef<google.maps.marker.AdvancedMarkerElement | google.maps.Marker | null>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  const [address, setAddress] = useState<AddressParts | null>(null);
  const [text, setText] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "missing-key" | "error">(
    "idle"
  );
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  // Bootstrap Google Maps once
  useEffect(() => {
    const loader = getGoogleMapsLoader();
    if (!loader) {
      setStatus("missing-key");
      return;
    }
    setStatus("loading");

    let cancelled = false;
    loader
      .load()
      .then(async () => {
        if (cancelled || !inputRef.current) return;

        // 1. Autocomplete (US addresses only)
        const ac = new google.maps.places.Autocomplete(inputRef.current, {
          fields: ["address_components", "formatted_address", "geometry"],
          componentRestrictions: { country: ["us"] },
          types: ["address"],
        });
        autocompleteRef.current = ac;

        ac.addListener("place_changed", () => {
          const place = ac.getPlace();
          const parsed = placeToAddress(place);
          if (!parsed) return;
          setAddress(parsed);
          setText(parsed.formatted);
          renderMap(parsed);
        });

        // 2. Map (initially hidden, becomes visible once a place is picked)
        if (mapRef.current && !mapInstanceRef.current) {
          mapInstanceRef.current = new google.maps.Map(mapRef.current, {
            center: { lat: 29.4241, lng: -98.4936 }, // San Antonio default
            zoom: 16,
            disableDefaultUI: true,
            gestureHandling: "cooperative",
            mapId: "lightkeeper-dark", // styled via Cloud Map Style if user creates one; fallback to default
            styles: DARK_MAP_STYLE,
            backgroundColor: "#0a1628",
          });
        }

        setStatus("ready");
      })
      .catch((err) => {
        console.error("Google Maps failed to load:", err);
        setStatus("error");
      });

    return () => {
      cancelled = true;
      if (autocompleteRef.current) {
        google.maps.event.clearInstanceListeners(autocompleteRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function renderMap(addr: AddressParts) {
    if (!mapInstanceRef.current) return;
    const pos = { lat: addr.lat, lng: addr.lng };
    mapInstanceRef.current.panTo(pos);
    mapInstanceRef.current.setZoom(17);

    if (markerRef.current) {
      if ("setPosition" in markerRef.current) {
        (markerRef.current as google.maps.Marker).setPosition(pos);
      } else {
        (markerRef.current as google.maps.marker.AdvancedMarkerElement).position = pos;
      }
      return;
    }

    // Use Marker (works without a paid Map ID).
    markerRef.current = new google.maps.Marker({
      position: pos,
      map: mapInstanceRef.current,
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 9,
        fillColor: "#f5b84d",
        fillOpacity: 1,
        strokeColor: "#0a1628",
        strokeWeight: 3,
      },
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    // If autocomplete resolved an address, prefer that.
    if (address) {
      if (onSelected) {
        onSelected(address);
        setSubmitting(false);
        return;
      }
      const params = new URLSearchParams({
        addr: address.formatted,
        street: address.street,
        city: address.city,
        state: address.state,
        zip: address.postalCode,
        lat: String(address.lat),
        lng: String(address.lng),
      });
      router.push(`/find-my-path?${params.toString()}`);
      return;
    }

    // Manual entry fallback (no autocomplete available, or user didn't pick).
    const typed = text.trim();
    if (!typed) {
      inputRef.current?.focus();
      setSubmitting(false);
      return;
    }
    const params = new URLSearchParams({ addr: typed });
    router.push(`/find-my-path?${params.toString()}`);
  }

  const isHero = variant === "hero";
  const isCard = variant === "card";

  // White card variant for the photo hero (matches reference design).
  if (isCard) {
    return (
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-xl bg-white rounded-xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)] p-5 md:p-6 text-left"
      >
        <label
          htmlFor="lk-address"
          className="block font-mono text-[10px] tracking-widest2 uppercase text-ink-900/70 font-semibold"
        >
          Enter your address to get started
        </label>

        <div className="mt-3 flex flex-col sm:flex-row gap-3">
          <input
            ref={inputRef}
            id="lk-address"
            type="text"
            inputMode="search"
            autoComplete="off"
            placeholder="Property address (e.g. 123 Oak St, San Antonio)"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (address) setAddress(null);
            }}
            className="flex-1 bg-white border border-sunset-400 focus:border-sunset-500 focus:ring-2 focus:ring-sunset-200 rounded-md px-4 py-3 text-[15px] text-ink-900 placeholder:text-slate-400 outline-none transition"
          />
          <button
            type="submit"
            disabled={submitting || !text.trim()}
            className="btn-cta disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap text-[12px]"
          >
            {submitting ? "Loading…" : "Start →"}
          </button>
        </div>

        {/* Map preview only renders if Maps loaded and a place was picked */}
        <div
          className={`overflow-hidden transition-all duration-500 ${
            address ? "max-h-[260px] opacity-100 mt-5" : "max-h-0 opacity-0"
          }`}
        >
          <div
            ref={mapRef}
            className="h-[220px] w-full rounded-md border border-slate-200"
          />
        </div>

        {status === "missing-key" && process.env.NODE_ENV === "development" && (
          <p className="mt-3 text-[10px] font-mono uppercase tracking-wider2 text-slate-500">
            DEV NOTE: set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to enable autocomplete.
          </p>
        )}
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={
        isHero
          ? "bracket-frame bg-ink-800/40 backdrop-blur border border-sand-50/10 p-6 md:p-8 rounded-sm"
          : "bg-ink-800/40 border border-sand-50/10 rounded-sm p-5"
      }
    >
      <label htmlFor="lk-address" className="eyebrow flex items-center gap-2">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-beam-300 animate-glint" />
        Enter your home address
      </label>

      <div className="mt-3 flex flex-col md:flex-row gap-3">
        <input
          ref={inputRef}
          id="lk-address"
          type="text"
          inputMode="search"
          autoComplete="off"
          placeholder="123 Main St, San Antonio, TX 78205"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            // Wipe the resolved address if the user keeps typing
            if (address) setAddress(null);
          }}
          className="flex-1 bg-transparent border-0 border-b border-sand-50/30 focus:border-beam-300 focus:outline-none px-1 py-3 text-lg md:text-xl text-sand-50 placeholder:text-sand-300/50 font-display italic"
        />
        <button
          type="submit"
          disabled={submitting || !text.trim()}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
        >
          {submitting ? "Charting…" : "Continue →"}
        </button>
      </div>

      {/* Trust strip */}
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-wider2 uppercase text-sand-200/70">
        <li className="flex items-center gap-2">
          <Check /> No obligation
        </li>
        <li className="flex items-center gap-2">
          <Check /> Free local move
        </li>
        <li className="flex items-center gap-2">
          <Check /> Cash or MLS
        </li>
      </ul>

      {/* Map preview (only shown after a place is selected) */}
      <div
        className={`overflow-hidden transition-all duration-500 ${
          address ? "max-h-[280px] opacity-100 mt-6" : "max-h-0 opacity-0"
        }`}
      >
        <div className="relative">
          <div
            ref={mapRef}
            className="h-[240px] w-full rounded-sm border border-beam-300/30"
          />
          {address && (
            <div className="absolute top-3 left-3 bg-ink-900/85 backdrop-blur px-3 py-2 rounded-sm border border-beam-300/30">
              <div className="font-mono text-[10px] tracking-widest2 uppercase text-beam-300">
                Bearing locked
              </div>
              <div className="font-display text-sm text-sand-50">
                {address.street || address.formatted}
              </div>
              <div className="font-mono text-[10px] text-sand-300/70 mt-0.5">
                {address.lat.toFixed(4)}° N · {Math.abs(address.lng).toFixed(4)}° W
              </div>
            </div>
          )}
        </div>
      </div>

      {status === "missing-key" && process.env.NODE_ENV === "development" && (
        <p className="mt-4 text-[11px] font-mono uppercase tracking-wider2 text-beam-200/80">
          DEV NOTE: NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is not set.
          The form still works as plain text entry; add the key to enable
          autocomplete + map preview.
        </p>
      )}
      {status === "error" && (
        <p className="mt-4 text-[11px] font-mono uppercase tracking-wider2 text-beam-200/80">
          Type the full address and continue.
        </p>
      )}
    </form>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 12 12" className="w-3 h-3 text-beam-300" aria-hidden="true">
      <path
        d="M2 6.5 L5 9 L10 3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------------------------------------------------------------------- */
/*  Custom dark map style, applied via the `styles` map option.           */
/*  Avoids needing a paid Cloud-styled Map ID.                            */
/* ---------------------------------------------------------------------- */
const DARK_MAP_STYLE: google.maps.MapTypeStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#0a1628" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0a1628" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8a7c54" }] },
  {
    featureType: "administrative.locality",
    elementType: "labels.text.fill",
    stylers: [{ color: "#dccfa8" }],
  },
  {
    featureType: "poi",
    elementType: "labels.text.fill",
    stylers: [{ color: "#8a7c54" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#0f1d34" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#16273f" }],
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: "#b8a878" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#1f3252" }],
  },
  {
    featureType: "road.highway",
    elementType: "labels.text.fill",
    stylers: [{ color: "#f5b84d" }],
  },
  {
    featureType: "transit",
    elementType: "geometry",
    stylers: [{ color: "#0f1d34" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#050b18" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#2a4068" }],
  },
];
