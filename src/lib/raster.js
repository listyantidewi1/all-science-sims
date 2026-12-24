/**
 * raster — a picture of coloured cells, painted once and then drawn as one image.
 * Thousands of fillRect calls in every frame make a phone stutter; one drawImage does not.
 *
 *   const cells = raster();
 *   cells.paint(cols, rows, (col, row) => [r, g, b, alpha 0–1] or null);   // only when the cells change
 *   cells.draw(ctx, x, y, width, height);                                  // in every frame
 */
export function raster() {
  const canvas = document.createElement('canvas');
  return {
    paint(cols, rows, color) {
      canvas.width = cols;
      canvas.height = rows;
      const ctx = canvas.getContext('2d'), image = ctx.createImageData(cols, rows), d = image.data;
      for (let row = 0, k = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++, k += 4) {
          const c = color(col, row);
          if (!c) continue;
          d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = Math.round((c[3] ?? 1) * 255);
        }
      }
      ctx.putImageData(image, 0, 0);
    },
    draw(ctx, x, y, w, h) {
      const smooth = ctx.imageSmoothingEnabled;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(canvas, x, y, w, h);
      ctx.imageSmoothingEnabled = smooth;
    },
  };
}
