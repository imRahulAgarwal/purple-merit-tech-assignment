"use client";

import { Image as ImageIcon } from "lucide-react";
import { useState } from "react";
import Cropper, { type Area, type Point } from "react-easy-crop";

import PhotoDialog from "@/components/auth/photo/photo-dialog";
import PrimaryButton from "@/components/auth/primary-button";

type CropPhotoDialogProps = {
    isOpen: boolean;
    imageSrc: string | null;
    isSaving: boolean;
    onCancel: () => void;
    onSave: (cropArea: Area) => void;
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
// Round guide size inside the 376px crop area, as in the design.
const CROP_GUIDE_SIZE = { width: 280, height: 280 };

export default function CropPhotoDialog({ isOpen, imageSrc, isSaving, onCancel, onSave }: CropPhotoDialogProps) {
    const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(MIN_ZOOM);
    const [cropArea, setCropArea] = useState<Area | null>(null);

    function saveCrop() {
        if (cropArea === null) {
            return;
        }

        onSave(cropArea);
    }

    return (
        <PhotoDialog
            isOpen={isOpen}
            titleId="crop-dialog-title"
            title="Crop your photo"
            description="For best results, use a PNG or JPG image at least 300 × 300px."
            onClose={onCancel}>
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-ink-strong">
                {imageSrc !== null && (
                    <Cropper
                        image={imageSrc}
                        crop={crop}
                        zoom={zoom}
                        minZoom={MIN_ZOOM}
                        maxZoom={MAX_ZOOM}
                        aspect={1}
                        cropShape="round"
                        cropSize={CROP_GUIDE_SIZE}
                        objectFit="cover"
                        showGrid={false}
                        onCropChange={setCrop}
                        onZoomChange={setZoom}
                        onCropComplete={(_croppedArea, croppedAreaPixels) => {
                            setCropArea(croppedAreaPixels);
                        }}
                        style={{
                            cropAreaStyle: {
                                border: "2px solid #ffffff",
                                color: "rgba(24, 23, 29, 0.3)",
                            },
                        }}
                    />
                )}
            </div>
            <div className="flex h-5 items-center gap-3.5">
                <ImageIcon
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-ink"
                />
                <input
                    type="range"
                    aria-label="Zoom"
                    min={MIN_ZOOM}
                    max={MAX_ZOOM}
                    step={0.01}
                    value={zoom}
                    onChange={(event) => {
                        setZoom(Number(event.target.value));
                    }}
                    className="zoom-slider w-full"
                />
                <ImageIcon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-ink"
                />
            </div>
            <div className="grid grid-cols-auth-photo-actions gap-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="h-12 cursor-pointer text-sm leading-auto font-medium text-muted">
                    Cancel
                </button>
                <PrimaryButton
                    type="button"
                    weight="normal"
                    isLoading={isSaving}
                    onClick={saveCrop}>
                    Save Photo
                </PrimaryButton>
            </div>
        </PhotoDialog>
    );
}
