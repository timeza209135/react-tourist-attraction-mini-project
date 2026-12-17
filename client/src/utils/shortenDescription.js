const DESCRIPTION_MAX_LENGTH = 100;

export function shortenDescription(description) {
  const singleLineDescription = description.replace(/\s+/g, " ").trim();

  if (singleLineDescription.length <= DESCRIPTION_MAX_LENGTH) {
    return singleLineDescription;
  }

  return `${singleLineDescription.slice(0, DESCRIPTION_MAX_LENGTH).trimEnd()} ...`;
}
