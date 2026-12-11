// Stands in for "@storyblok/react/rsc" (see next.config.ts). A prototype has no Storyblok editor, so the editable
// attributes are empty, and a nested CMS block renders nothing: pass the real content in as props instead.
export type SbBlokData = { _uid: string; component: string; _editable?: string; [key: string]: unknown };

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function storyblokEditable(_blok: SbBlokData): Record<string, string> {
  return {};
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function StoryblokServerComponent(_props: { blok: SbBlokData }) {
  return null;
}

// The fixtures behind some stories register their blocks with it; there is no registry here to put them in.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function setComponents(_components: Record<string, unknown>) {}

// Production's Storyblok client is set up with these (lib/storyblok/storyblok.ts). A page that imports production's
// data code for its pure parts (the account's All meals) brings them along; a prototype reads Storyblok's public CDN
// itself, so the client is never asked for anything, and if it were it says so.
export const apiPlugin = {};
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function storyblokInit(_options: Record<string, unknown>) {
  return () => {
    throw new Error("No Storyblok client in a prototype: read the public CDN instead (see storyblok-products)");
  };
}
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function getComponent(_name: string): undefined {
  return undefined;
}
