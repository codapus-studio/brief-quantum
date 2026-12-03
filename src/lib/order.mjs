export const editorialOrder = (a, b) =>
  b.data.date.localeCompare(a.data.date) ||
  a.data.importance.localeCompare(b.data.importance) ||
  a.data.title.localeCompare(b.data.title, 'en') ||
  a.id.localeCompare(b.id);

export function articlePath(id, date) {
  const [year, month] = date.split('-');
  const prefix = `${year}/${month}/${date}-`;
  const slug = id.slice(prefix.length);
  if (!id.startsWith(prefix) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Invalid filename: ${id}. Expected ${prefix}<slug>.md`);
  }
  return `${date}/${slug}`;
}
