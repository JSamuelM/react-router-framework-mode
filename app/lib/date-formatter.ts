export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('es-SV', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
