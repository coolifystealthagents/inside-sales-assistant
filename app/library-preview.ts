import previews from './library-previews.json';
const bySource: Readonly<Record<string, string>> = previews;
export function libraryPreview(source: string) {
  const file = bySource[source];
  return file ? '/specialist-studio/library/' + file : source;
}
