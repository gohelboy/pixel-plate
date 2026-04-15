"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

const STORAGE_KEY_PREFIX = "digithela.catalog.wishlist";

function areSameIds(left, right) {
  if (left === right) {
    return true;
  }

  if (left.length !== right.length) {
    return false;
  }

  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) {
      return false;
    }
  }

  return true;
}

function getStorageKey(shopId) {
  return `${STORAGE_KEY_PREFIX}.${shopId}`;
}

function readWishlistIds(storageKey) {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const rawValue = window.localStorage.getItem(storageKey);
    if (!rawValue) {
      return [];
    }

    const parsedValue = JSON.parse(rawValue);
    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return parsedValue.filter(
      (value, index, values) =>
        typeof value === "string" &&
        value.trim() &&
        values.indexOf(value) === index,
    );
  } catch {
    return [];
  }
}

function persistWishlistIds(storageKey, ids) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    if (ids.length === 0) {
      window.localStorage.removeItem(storageKey);
      return;
    }

    window.localStorage.setItem(storageKey, JSON.stringify(ids));
  } catch {
    // Ignore storage failures so the public menu still works.
  }
}

export function useLocalWishlist(shopId, validItemIds = []) {
  const [savedIds, setSavedIds] = useState([]);
  const [isReady, setIsReady] = useState(false);
  const validItemIdsKey = useMemo(() => validItemIds.join("|"), [validItemIds]);
  const validItemIdSet = useMemo(() => new Set(validItemIds), [validItemIdsKey]);
  const storageKey = useMemo(
    () => (shopId ? getStorageKey(shopId) : null),
    [shopId],
  );

  useEffect(() => {
    if (!storageKey) {
      setSavedIds((currentIds) => (currentIds.length === 0 ? currentIds : []));
      setIsReady((currentValue) => (currentValue ? currentValue : true));
      return;
    }

    const storedIds = readWishlistIds(storageKey);
    const prunedIds = storedIds.filter((id) => validItemIdSet.has(id));

    setSavedIds((currentIds) =>
      areSameIds(currentIds, prunedIds) ? currentIds : prunedIds,
    );
    persistWishlistIds(storageKey, prunedIds);
    setIsReady((currentValue) => (currentValue ? currentValue : true));
  }, [storageKey, validItemIdSet]);

  const toggleSaved = useCallback(
    (itemId) => {
      if (!storageKey || !itemId || !validItemIdSet.has(itemId)) {
        return;
      }

      setSavedIds((currentIds) => {
        const nextIds = currentIds.includes(itemId)
          ? currentIds.filter((id) => id !== itemId)
          : [...currentIds, itemId];

        persistWishlistIds(storageKey, nextIds);
        return nextIds;
      });
    },
    [storageKey, validItemIdSet],
  );

  const isSaved = useCallback(
    (itemId) => savedIds.includes(itemId),
    [savedIds],
  );

  return {
    savedIds,
    savedCount: savedIds.length,
    isReady,
    isSaved,
    toggleSaved,
  };
}
