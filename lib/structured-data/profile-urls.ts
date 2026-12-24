/**
 * The profile links that are filled in. They are typed by hand in the
 * dashboard, so anything that isn't a full web address is left out of `sameAs`.
 */
export function profileUrls(...urls: (string | undefined)[]): string[] {
  return urls.filter(
    (url): url is string =>
      Boolean(url) && /^https?:\/\/\S+$/.test(url!) && URL.canParse(url!),
  );
}
