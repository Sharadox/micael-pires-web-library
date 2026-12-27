import { expect, test } from "vitest";
import { imageType } from "@sharadox/micael-pires-web-library/image-type";

test("the type from the bytes", () => {
  expect(imageType(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))).toBe("jpeg");
  expect(imageType(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0]))).toBe("png");
  expect(imageType(new Uint8Array([0x52, 0x49, 0x46, 0x46, 1, 2, 3, 4, 0x57, 0x45, 0x42, 0x50]))).toBe("webp");
  expect(imageType(new Uint8Array([0x52, 0x49, 0x46, 0x46, 1, 2, 3, 4, 0x41, 0x56, 0x49, 0x20]))).toBeUndefined();
  expect(imageType(new TextEncoder().encode("<svg"))).toBeUndefined();
  expect(imageType(new Uint8Array())).toBeUndefined();
});
