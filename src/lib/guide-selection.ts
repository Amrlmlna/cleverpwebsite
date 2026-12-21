// Keep the curated reading path when no Studio ranking has been set.
const defaults = [
  "cara-impor-cv-lama-ke-career-bank",
  "cara-menyesuaikan-cv-dengan-deskripsi-lowongan",
  "cara-mencatat-dan-memantau-lamaran-kerja",
];

type Guide = { slug: string; homeRank?: number };

export function homeGuides<T extends Guide>(posts: T[]) {
  const rank = (post: T) => {
    const order = post.homeRank;
    if (order && Number.isInteger(order) && order >= 1 && order <= 3) return order;
    const index = defaults.indexOf(post.slug);
    return index < 0 ? 7 : index + 4;
  };
  return [...posts].sort((a, b) => rank(a) - rank(b)).slice(0, 3);
}

type Tagged = { slug: string; tags: string[]; category: string; related?: string[] };

export function relatedGuides<T extends Tagged>(post: Tagged, posts: T[]) {
  const score = (item: T) =>
    Number(item.category === post.category) +
    item.tags.filter((tag) => post.tags.includes(tag)).length * 2;
  const remaining = new Map(posts.filter((p) => p.slug !== post.slug).map((p) => [p.slug, p]));
  const picks: T[] = [];
  for (const slug of post.related ?? []) {
    const item = remaining.get(slug);
    if (!item) continue;
    picks.push(item);
    remaining.delete(slug);
    if (picks.length === 3) return picks;
  }
  return picks.concat([...remaining.values()].sort((a, b) => score(b) - score(a))).slice(0, 3);
}
