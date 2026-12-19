/** Adds the page address (Zoho stores it with the enquiry) and asks the form to report its height. */
export function withReferrer(form: string) {
  let referrer = window.location.href;
  if (referrer.length > 1800) {
    const queryIndex = referrer.indexOf("?");
    if (queryIndex > -1) referrer = referrer.slice(0, queryIndex);
    referrer = referrer.slice(0, 1800);
  }
  const url = new URL(form);
  url.searchParams.set("referrername", referrer);
  url.searchParams.set("zf_rszfm", "1");
  return url.toString();
}

/** The form posts "<formperma>|<height>" to the page. Returns that height, or null for any other message. */
export function zohoHeight(event: MessageEvent, form: string) {
  const perma = form.split("/formperma/")[1]?.split(/[/?#]/)[0];
  if (!perma || !/^https:\/\/forms\.zohopublic\.[a-z.]+$/.test(event.origin) || typeof event.data !== "string") return null;
  const [from, value] = event.data.split("|");
  const height = Number.parseInt(value, 10);
  return from === perma && height >= 200 && height <= 4000 ? height + 15 : null;
}
