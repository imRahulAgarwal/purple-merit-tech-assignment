"use client";

import { useEffect, useRef, useState } from "react";
import type { Area } from "react-easy-crop";

import type { PhotoError } from "@/components/auth/photo/avatar-picker";
import { MAX_PHOTO_SIZE_BYTES } from "@/data/auth";
import { getCroppedImage } from "@/lib/crop-image";
import { uploadProfilePhoto } from "@/lib/mock-auth";

type CropSource = {
    imageSrc: string;
    fileName: string;
};

type PendingUpload = {
    blob: Blob;
    fileName: string;
};

/**
 * Photo part of the profile step: pick a file → size check → crop → mock upload, which can
 * fail and be retried. Object URLs are revoked when replaced so they don't leak.
 */
export default function useProfilePhoto() {
    const [photoUrl, setPhotoUrl] = useState<string | null>(null);
    const [photoError, setPhotoError] = useState<PhotoError | null>(null);
    const [cropSource, setCropSource] = useState<CropSource | null>(null);
    const [pendingUpload, setPendingUpload] = useState<PendingUpload | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const photoUrlRef = useRef<string | null>(null);

    useEffect(() => {
        return () => {
            if (photoUrlRef.current !== null) {
                URL.revokeObjectURL(photoUrlRef.current);
            }
        };
    }, []);

    function openFilePicker() {
        fileInputRef.current?.click();
    }

    function selectFile(event: React.ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];

        // Clear the input so picking the same file again still fires a change event.
        event.target.value = "";

        if (file === undefined) {
            return;
        }

        if (file.size > MAX_PHOTO_SIZE_BYTES) {
            setPhotoError("tooLarge");

            return;
        }

        setCropSource({ imageSrc: URL.createObjectURL(file), fileName: file.name });
    }

    function closeCrop() {
        if (cropSource !== null) {
            URL.revokeObjectURL(cropSource.imageSrc);
        }

        setCropSource(null);
    }

    function showUploadedPhoto({ blob }: { blob: Blob }) {
        if (photoUrlRef.current !== null) {
            URL.revokeObjectURL(photoUrlRef.current);
        }

        const nextPhotoUrl = URL.createObjectURL(blob);

        photoUrlRef.current = nextPhotoUrl;
        setPhotoUrl(nextPhotoUrl);
        setPhotoError(null);
    }

    async function uploadPhoto({ blob, fileName }: PendingUpload) {
        setIsUploading(true);

        const isUploaded = await uploadProfilePhoto({ fileName });

        setIsUploading(false);

        if (isUploaded === false) {
            setPendingUpload({ blob, fileName });
            closeCrop();

            return;
        }

        setPendingUpload(null);
        closeCrop();
        showUploadedPhoto({ blob });
    }

    async function saveCrop(cropArea: Area) {
        if (cropSource === null) {
            return;
        }

        setIsUploading(true);

        const blob = await getCroppedImage({ imageSrc: cropSource.imageSrc, cropArea });

        if (blob === null) {
            setIsUploading(false);

            return;
        }

        await uploadPhoto({ blob, fileName: cropSource.fileName });
    }

    async function retryUpload() {
        if (pendingUpload === null) {
            return;
        }

        await uploadPhoto(pendingUpload);
    }

    function cancelUpload() {
        setPendingUpload(null);
    }

    return {
        photoUrl,
        photoError,
        setPhotoError,
        cropSource,
        isUploadFailed: pendingUpload !== null,
        isUploading,
        fileInputRef,
        openFilePicker,
        selectFile,
        closeCrop,
        saveCrop,
        retryUpload,
        cancelUpload,
    };
}
