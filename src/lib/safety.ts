export function isAdult(birthDate: string | null, today: string): boolean {
  if (!birthDate || !/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) return false;
  const birthday = new Date(`${birthDate}T00:00:00Z`);
  const now = new Date(`${today}T00:00:00Z`);
  if (Number.isNaN(birthday.getTime()) || Number.isNaN(now.getTime()) || birthday > now) return false;
  const eighteenth = new Date(birthday);
  eighteenth.setUTCFullYear(birthday.getUTCFullYear() + 18);
  return now >= eighteenth;
}
export function validUpload(kind: string, filename: string, size: number): boolean {
  const extension = filename.split('.').at(-1)?.toLowerCase();
  return size > 0 && size <= 20 * 1024 * 1024 && (kind === 'project' ? extension === 'pot' || extension === 'sb3' : extension === 'js');
}
