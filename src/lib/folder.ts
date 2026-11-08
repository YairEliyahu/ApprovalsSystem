export function normalizeFolderName(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

export function isFolderName(value: string) {
  const name = normalizeFolderName(value);
  return name.length >= 2 && name.length <= 40;
}

export function isFolderId(value: string) {
  return /^[a-z0-9]{8,40}$/i.test(value);
}
