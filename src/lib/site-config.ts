export const siteConfig = {
  brandName: "Karya Pratama Packaging",
  requestQuote: {
    label: "Request a Quote",
    href: null as string | null,
  },
} as const;

export function requestQuoteHref(): string | null {
  return siteConfig.requestQuote.href;
}
