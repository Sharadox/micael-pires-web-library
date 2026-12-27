import { afterEach, expect, test, vi } from "vitest";
import { downloadFile } from "@sharadox/micael-pires-web-library/file-download";

afterEach(() => vi.restoreAllMocks());

test("downloads a text as a named file through a link that is gone at once", async () => {
  const create = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:file");
  const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
  const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  downloadFile("words.txt", "one two", "text/plain");
  const blob = create.mock.calls[0]![0] as Blob;
  expect(await blob.text()).toBe("one two");
  expect(blob.type).toBe("text/plain");
  expect(click).toHaveBeenCalledOnce();
  expect(document.querySelector("a[download]")).toBeNull();
  expect(revoke).toHaveBeenCalledWith("blob:file");
});
