const CLOUDINARY_UPLOAD_PATH = "/image/upload/";

export function getCloudinaryImageUrl(url, width = 1200) {
  const targetWidth = Math.max(1, Math.round(Number(width) || 1200));
  const uploadPathIndex = url.indexOf(CLOUDINARY_UPLOAD_PATH);

  if (uploadPathIndex === -1) {
    return url;
  }

  const transformationsStart =
    uploadPathIndex + CLOUDINARY_UPLOAD_PATH.length;
  const transformationsEnd = url.indexOf("/", transformationsStart);

  if (transformationsEnd === -1) {
    return url;
  }

  const transformations = url.slice(transformationsStart, transformationsEnd);

  if (/^v\d+$/.test(transformations)) {
    const versionAndAsset = url.slice(transformationsStart);
    return `${url.slice(0, transformationsStart)}f_auto,q_auto,w_${targetWidth},c_limit/${versionAndAsset}`;
  }

  const updatedTransformations = transformations
    .split(",")
    .filter(
      (transformation) =>
      !transformation.startsWith("f_") && !/^w_\d+$/.test(transformation),
    );
  updatedTransformations.unshift("f_auto");

  if (
    !updatedTransformations.some((transformation) =>
      transformation.startsWith("q_auto"),
    )
  ) {
    updatedTransformations.push("q_auto");
  }

  updatedTransformations.push(`w_${targetWidth}`);

  if (!updatedTransformations.includes("c_limit")) {
    updatedTransformations.push("c_limit");
  }

  const transformationPath = updatedTransformations.join(",");
  return `${url.slice(0, transformationsStart)}${transformationPath}${url.slice(transformationsEnd)}`;
}

export function getCloudinaryImageSrcSet(url, widths = [480, 900, 1200]) {
  if (!url?.includes(CLOUDINARY_UPLOAD_PATH)) return undefined;
  return widths
    .map((width) => `${getCloudinaryImageUrl(url, width)} ${width}w`)
    .join(", ");
}

const localBannerPath = (url, width) => {
  if (!url?.startsWith("/images/Banner/")) return undefined;
  const name = url.split("/").at(-1).replace(/\.[^.]+$/, "");
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `/images/Banner/${slug}-${width}.webp`;
};

export function getOptimizedImageUrl(url, width = 900) {
  if (url?.includes(CLOUDINARY_UPLOAD_PATH)) return getCloudinaryImageUrl(url, width);
  return localBannerPath(url, width) || url;
}

export function getImageSrcSet(url, widths = [480, 900, 1200]) {
  if (url?.includes(CLOUDINARY_UPLOAD_PATH)) return getCloudinaryImageSrcSet(url, widths);
  if (!url?.startsWith("/images/Banner/")) return undefined;
  return widths.map((width) => `${localBannerPath(url, width)} ${width}w`).join(", ");
}
