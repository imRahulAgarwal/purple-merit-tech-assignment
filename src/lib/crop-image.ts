import type { Area } from "react-easy-crop";

import { CROPPED_PHOTO_SIZE } from "@/data/auth";

async function loadImage({ imageSrc }: { imageSrc: string }) {
    const image = new Image();

    image.src = imageSrc;
    await image.decode();

    return image;
}

/**
 * Draws the selected square of the photo onto a canvas and returns it as a PNG blob,
 * so the profile shows exactly what the user framed in the crop modal.
 */
export async function getCroppedImage({ imageSrc, cropArea }: { imageSrc: string; cropArea: Area }) {
    const image = await loadImage({ imageSrc });
    const canvas = document.createElement("canvas");

    canvas.width = CROPPED_PHOTO_SIZE;
    canvas.height = CROPPED_PHOTO_SIZE;

    const context = canvas.getContext("2d");

    if (context === null) {
        return null;
    }

    context.drawImage(
        image,
        cropArea.x,
        cropArea.y,
        cropArea.width,
        cropArea.height,
        0,
        0,
        CROPPED_PHOTO_SIZE,
        CROPPED_PHOTO_SIZE
    );

    return new Promise<Blob | null>((resolve) => {
        canvas.toBlob(resolve, "image/png");
    });
}
