"use client";

import { Loader2, MapPin } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  formatPhotonFeatureLabel,
  photonFeatureKey,
} from "@/lib/photon-address";
import { cn } from "@/lib/utils";

const PHOTON_API = "https://photon.komoot.io/api/";
const DEBOUNCE_MS = 350;
const MIN_QUERY_LEN = 2;

function isAbortError(e) {
  return e?.name === "AbortError";
}

export function AddressAutocompleteInput({
  field,
  placeholder,
  disabled,
  className,
}) {
  const listId = useId();
  const containerRef = useRef(null);
  const debounceRef = useRef(null);
  const abortRef = useRef(null);
  const fieldRef = useRef(field);
  fieldRef.current = field;

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [highlight, setHighlight] = useState(-1);

  const suggestionsRef = useRef(suggestions);
  const highlightRef = useRef(highlight);
  const openRef = useRef(open);
  suggestionsRef.current = suggestions;
  highlightRef.current = highlight;
  openRef.current = open;

  const fetchSuggestions = useCallback(async (query) => {
    const q = query.trim();
    if (q.length < MIN_QUERY_LEN) {
      setSuggestions([]);
      setOpen(false);
      setHighlight(-1);
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);

    try {
      const url = `${PHOTON_API}?q=${encodeURIComponent(q)}&limit=8&lang=en`;
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error("Search failed");
      const data = await res.json();
      const feats = Array.isArray(data.features) ? data.features : [];
      setSuggestions(feats);
      setOpen(feats.length > 0);
      setHighlight(-1);
    } catch (e) {
      if (isAbortError(e)) return;
      setSuggestions([]);
      setOpen(false);
    } finally {
      setLoading(false);
    }
  }, []);

  const closeList = useCallback(() => {
    setOpen(false);
    setSuggestions([]);
    setHighlight(-1);
  }, []);

  const selectFeature = useCallback(
    (feature) => {
      const label = formatPhotonFeatureLabel(feature);
      const f = fieldRef.current;
      if (label) {
        f.onChange({ target: { value: label, name: f.name } });
      }
      closeList();
    },
    [closeList],
  );

  const onInputChange = useCallback(
    (e) => {
      fieldRef.current.onChange(e);
      const v = e.target.value;
      if (debounceRef.current != null) clearTimeout(debounceRef.current);
      debounceRef.current = window.setTimeout(() => {
        fetchSuggestions(v);
      }, DEBOUNCE_MS);
      if (v.trim().length < MIN_QUERY_LEN) {
        setSuggestions([]);
        setOpen(false);
        setHighlight(-1);
      }
    },
    [fetchSuggestions],
  );

  const onKeyDown = useCallback(
    (e) => {
      const sug = suggestionsRef.current;
      const hi = highlightRef.current;
      const isListActive = openRef.current && sug.length > 0;

      if (!isListActive) {
        if (e.key === "Escape") setOpen(false);
        return;
      }

      switch (e.key) {
        case "Escape":
          e.preventDefault();
          setOpen(false);
          break;
        case "ArrowDown":
          e.preventDefault();
          setHighlight((h) => (h + 1) % sug.length);
          break;
        case "ArrowUp":
          e.preventDefault();
          setHighlight((h) => (h <= 0 ? sug.length - 1 : h - 1));
          break;
        case "Enter":
          if (hi >= 0) {
            e.preventDefault();
            selectFeature(sug[hi]);
          }
          break;
        default:
          break;
      }
    },
    [selectFeature],
  );

  const onFocus = useCallback((e) => {
    fieldRef.current.onFocus?.(e);
    if (suggestionsRef.current.length > 0) setOpen(true);
  }, []);

  useEffect(() => {
    const onDocMouseDown = (ev) => {
      if (containerRef.current?.contains(ev.target)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onDocMouseDown);
    return () => document.removeEventListener("mousedown", onDocMouseDown);
  }, []);

  useEffect(
    () => () => {
      if (debounceRef.current != null) clearTimeout(debounceRef.current);
      abortRef.current?.abort();
    },
    [],
  );

  const showList = open && suggestions.length > 0;

  return (
    <div ref={containerRef}>
      <div className="relative">
        <Input
          {...field}
          onChange={onInputChange}
          onKeyDown={onKeyDown}
          disabled={disabled}
          placeholder={placeholder}
          className={className}
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={showList ? listId : undefined}
          onFocus={onFocus}
        />
        {loading ? (
          <Loader2 className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
        ) : null}

        {showList ? (
          <div
            id={listId}
            role="listbox"
            className="absolute top-full left-0 right-0 z-[10000] mt-1 max-h-60 overflow-auto rounded-md border border-border bg-popover text-popover-foreground shadow-md"
          >
            {suggestions.map((f, i) => {
              const label = formatPhotonFeatureLabel(f);
              return (
                <div key={photonFeatureKey(f, i)}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={highlight === i}
                    className={cn(
                      "flex w-full items-start gap-2 px-3 py-2 text-left text-sm hover:bg-accent",
                      highlight === i && "bg-accent",
                    )}
                    onMouseEnter={() => setHighlight(i)}
                    onMouseDown={(ev) => ev.preventDefault()}
                    onClick={() => selectFeature(f)}
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="min-w-0 break-words">{label || "—"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
}
