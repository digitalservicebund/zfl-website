const RIS_BASE_URL = "https://testphase.rechtsinformationen.bund.de/gesetze";

// A law's `source` is either a RIS work ELI ("eli/bund/bgbl-1/2017/s3138"),
// resolved against the RIS host here so a host change is a one-line edit, or
// a full URL for sources outside RIS (EUR-Lex, gesetze-im-internet.de, …),
// used as-is.
export function resolveSourceUrl(source: string): string {
  return source.startsWith("http") ? source : `${RIS_BASE_URL}/${source}`;
}
