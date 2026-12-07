"use client";

import { useEffect } from "react";

import { loadGtmIfGranted } from "@/lib/analytics";

/**
 * Loads Google Tag Manager for a visitor who accepted analytics on an
 * earlier visit. First-time visitors get it from the consent banner, on
 * "Accept"; until then the page requests nothing from Google.
 */
export function GtmLoader() {
  useEffect(loadGtmIfGranted, []);
  return null;
}
