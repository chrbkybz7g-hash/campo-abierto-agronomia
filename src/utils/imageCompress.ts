/**
 * Compresses an image File in the browser using an offscreen canvas
 * so it fits comfortably inside Firestore documents without needing Cloud Storage.
 */
export async function compressImageFile(
  file: File,
  options: { maxWidth?: number; maxHeight?: number; maxBytes?: number } = {}
): Promise<string> {
  const maxWidth = options.maxWidth ?? 1200;
  const maxHeight = options.maxHeight ?? 800;
  const maxBytes = options.maxBytes ?? 340_000;

  if (!file.type.startsWith('image/')) {
    throw new Error('Selecciona un archivo de imagen válido (JPG, PNG o WebP).');
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('No se pudo leer la imagen seleccionada.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Formato de imagen no compatible.'));
    el.src = dataUrl;
  });

  const ratio = Math.min(1, maxWidth / img.width, maxHeight / img.height);
  const targetW = Math.max(1, Math.round(img.width * ratio));
  const targetH = Math.max(1, Math.round(img.height * ratio));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('No se pudo procesar la imagen en el navegador.');
  }
  ctx.drawImage(img, 0, 0, targetW, targetH);

  let quality = 0.84;
  let output = canvas.toDataURL('image/webp', quality);
  if (!output.startsWith('data:image/webp')) {
    output = canvas.toDataURL('image/jpeg', quality);
  }

  while (output.length > maxBytes && quality > 0.35) {
    quality -= 0.12;
    output = output.startsWith('data:image/webp')
      ? canvas.toDataURL('image/webp', quality)
      : canvas.toDataURL('image/jpeg', quality);
  }

  if (output.length > maxBytes) {
    throw new Error('La imagen es demasiado grande incluso comprimida. Prueba con una más ligera o usa un enlace HTTPS.');
  }

  return output;
}
