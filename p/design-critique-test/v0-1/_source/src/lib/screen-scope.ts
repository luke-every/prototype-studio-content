"use client";

import { createContext, useContext } from "react";

/**
 * What a screen drawn among others (see app/screens) has of its own, since the page's address is shared by all of them: the query that places it,
 * read in place of the address (the studio's controls). Null for the page on its own.
 */
export type ScreenScope = { search: string };
export const ScreenScopeContext = createContext<ScreenScope | null>(null);
export const useScreenScope = () => useContext(ScreenScopeContext);
