/**
 * Saves a text as a file on the device (the browser's download), without sending it anywhere.
 *
 * @example
 * downloadFile("recovery-phrase.txt", words, "text/plain");
 */
export function downloadFile(name: string, text: string, type: string): void {
  const address = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement("a");
  link.href = address;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(address);
}
