import { readProof, getPlayProof } from "./play.mjs";

function check(name, pass) {
  if (!pass) throw new Error(name);
  console.log("OK", name);
}

const schema = (data) => '<script type="application/ld+json">' + JSON.stringify(data) + "</script>";
const app = {
  "@type": "SoftwareApplication",
  name: "CleverCV: Test",
  aggregateRating: { ratingValue: "4,6" },
};
const row = (stars, body) => ({ reviewRating: { ratingValue: stars }, reviewBody: body });
const sample = "Fixture review for tests only.";
const html = schema({
  ...app,
  review: [
    row(5, sample),
    row(5, sample),
    row(4, "Four stars only."),
    row(5, "Email me@example.org"),
  ],
});
const proof = readProof(html);
check(
  "Indonesian milestone",
  readProof("<div>5&nbsp;rb+</div><span>Download</span>").downloads === 5000,
);
check("English milestone", readProof("10K+ Downloads").downloads === 10000);
check("Indonesian numerals", readProof("50.000+ unduhan").downloads === 50000);
check("No false rating", readProof("1 rb+ Download").rating === null);
check("Decimal rating", proof.rating === 4.6);
check(
  "Five stars, deduplicated, no email",
  proof.quotes.length === 1 && proof.quotes[0] === sample,
);
check(
  "Invalid JSON",
  readProof('<script type="application/ld+json">oops</script>').rating === null,
);
check("Ignore another app", readProof(schema({ ...app, name: "Other" })).rating === null);
check(
  "Ignore ten point rating",
  readProof(schema({ ...app, aggregateRating: { ratingValue: 4, bestRating: 10 } })).rating ===
    null,
);
check("Ignore script downloads", readProof("<script>99K+ Downloads</script>").downloads === 1000);
check(
  "Verified fallback",
  readProof("", { downloads: 5000, rating: 4.2, reviews: [{ stars: 5, text: sample }] })
    .quotes[0] === sample,
);
const mock = (body) => async () => ({
  ok: true,
  headers: { get: () => "text/html" },
  text: async () => body,
});
check(
  "Network failure",
  (
    await getPlayProof(async () => {
      throw new Error("offline");
    })
  ).downloads === 1000,
);
check(
  "Wrong page",
  (await getPlayProof(mock("<title>Consent</title>20K+ Downloads"))).downloads === 1000,
);
check(
  "Play page",
  (await getPlayProof(mock("<title>CleverCV: Demo</title>5K+ Downloads" + html))).rating === 4.6,
);
