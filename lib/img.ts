const link = (src: string, w: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;

export const picture = (src: string, widths: number[]) => ({
  src: link(src, widths[widths.length - 1]),
  srcSet: widths.map((w) => `${link(src, w)} ${w}w`).join(", "),
});
