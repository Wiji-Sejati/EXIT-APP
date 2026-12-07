import React, { useEffect, useRef, useState } from 'react';
import { Camera, CheckCircle2, RefreshCw, Upload, AlertCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export interface FaceVerificationCaptureProps {
  previewUrl: string | null;
  isVerified: boolean;
  onCapture: (sessionPreviewUrl: string) => void;
  onReset: () => void;
  error?: string;
}

const MAX_FILE_BYTES = 5 * 1024 * 1024;

export const FaceVerificationCapture: React.FC<FaceVerificationCaptureProps> = ({
  previewUrl,
  isVerified,
  onCapture,
  onReset,
  error,
}) => {
  const [cameraState, setCameraState] = useState<
    'idle' | 'starting' | 'streaming' | 'fallback'
  >('idle');
  const [cameraError, setCameraError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fallbackInputRef = useRef<HTMLInputElement | null>(null);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    return () => {
      stopCameraStream();
    };
  }, []);

  const startCamera = async () => {
    setCameraError(null);

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setCameraState('fallback');
      setCameraError(
        'Browser atau perangkat ini tidak mendukung akses kamera langsung. Silakan unggah foto selfie sebagai alternatif.'
      );
      return;
    }

    setCameraState('starting');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setCameraState('streaming');

      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {
            // autoPlay handle
          });
        }
      });
    } catch (err) {
      stopCameraStream();
      setCameraState('fallback');
      const errName = err instanceof DOMException ? err.name : '';
      if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError') {
        setCameraError(
          'Izin kamera ditolak. Berikan izin kamera di browser Anda atau gunakan unggah selfie di bawah ini.'
        );
      } else if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
        setCameraError(
          'Kamera depan tidak ditemukan pada perangkat ini. Silakan unggah foto selfie langsung.'
        );
      } else {
        setCameraError(
          'Kamera gagal dibuka. Anda tetap dapat melanjutkan verifikasi dengan mengunggah foto selfie.'
        );
      }
    }
  };

  const handleTakePhoto = () => {
    const video = videoRef.current;
    if (!video) return;

    const width = video.videoWidth || 480;
    const height = video.videoHeight || 640;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Mirror agar natural seperti kamera depan
      ctx.translate(width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, width, height);
    }

    const sessionDataUrl = canvas.toDataURL('image/jpeg', 0.85);
    stopCameraStream();
    setCameraState('idle');
    onCapture(sessionDataUrl);
  };

  const handleRetake = () => {
    stopCameraStream();
    onReset();
    setCameraError(null);
    startCamera();
  };

  const handleFallbackFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCameraError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setCameraError('File harus berupa gambar (JPG, PNG, atau WebP).');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setCameraError('Ukuran foto maksimal 5 MB.');
      return;
    }

    const sessionObjectUrl = URL.createObjectURL(file);
    stopCameraStream();
    setCameraState('idle');
    onCapture(sessionObjectUrl);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs font-semibold text-navy">
          Verifikasi Wajah <span className="text-status-error">*</span>
        </label>
        {isVerified && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-status-success-bg text-status-success text-[11px] font-semibold">
            <CheckCircle2 className="w-3 h-3" />
            Terverifikasi
          </span>
        )}
      </div>

      {/* Mode Kamera Aktif (Streaming dalam Bingkai Oval) */}
      {cameraState === 'streaming' && (
        <div className="rounded-lg border border-gold/40 bg-navy p-4 text-center space-y-3">
          <p className="text-xs font-semibold text-gold">
            Hadap lurus ke kamera
          </p>
          <div className="relative mx-auto w-44 h-56 sm:w-48 sm:h-60 rounded-[50%] overflow-hidden border-2 border-gold shadow-[0_0_24px_rgba(201,162,77,0.3)] bg-black">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover -scale-x-100"
            />
          </div>
          <div className="flex items-center justify-center gap-2.5 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="border-white/30 text-white hover:bg-white/10"
              onClick={() => {
                stopCameraStream();
                setCameraState('idle');
              }}
            >
              <X className="w-3.5 h-3.5 mr-1" />
              Batal
            </Button>
            <Button type="button" variant="primary" size="sm" onClick={handleTakePhoto}>
              <Camera className="w-3.5 h-3.5 mr-1.5" />
              Ambil Foto
            </Button>
          </div>
        </div>
      )}

      {/* Hasil Pratinjau Sesi Sudah Diambil */}
      {cameraState !== 'streaming' && previewUrl && isVerified && (
        <div className="rounded-lg border border-status-success/40 bg-ivory/70 p-4 flex flex-col sm:flex-row items-center gap-4">
          <div className="w-24 h-28 rounded-[50%] overflow-hidden border-2 border-status-success flex-shrink-0 bg-navy">
            <img
              src={previewUrl}
              alt="Pratinjau verifikasi wajah"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-status-success">
              <CheckCircle2 className="w-4 h-4" />
              <span>Verifikasi Wajah Berhasil (Pratinjau Sesi)</span>
            </div>
            <p className="text-[11px] text-ink-muted">
              Foto hanya digunakan untuk pratinjau selama sesi pendaftaran dan tidak disimpan permanen.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              iconLeft={RefreshCw}
              onClick={handleRetake}
            >
              Ulangi
            </Button>
          </div>
        </div>
      )}

      {/* State Awal / Memulai Kamera */}
      {cameraState !== 'streaming' && (!previewUrl || !isVerified) && (
        <div
          className={`rounded-lg border border-dashed p-4 text-center space-y-3 ${
            error || cameraError
              ? 'border-status-error/50 bg-status-error-bg/20'
              : 'border-border bg-ivory/60'
          }`}
        >
          {(cameraError || error) && (
            <div className="flex items-start gap-2 text-left text-xs text-status-error bg-status-error-bg p-2.5 rounded-md">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{cameraError || error}</span>
            </div>
          )}

          {cameraState !== 'fallback' ? (
            <>
              <div className="mx-auto w-14 h-16 rounded-[50%] border-2 border-dashed border-gold flex items-center justify-center bg-beige/50 text-navy">
                <Camera className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-navy">
                  Ambil Foto Wajah Langsung
                </p>
                <p className="text-[11px] text-ink-muted">
                  Pastikan pencahayaan cukup dan hadap lurus ke kamera depan.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  isLoading={cameraState === 'starting'}
                  onClick={startCamera}
                >
                  <Camera className="w-3.5 h-3.5 mr-1.5" />
                  Buka Kamera Verifikasi
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fallbackInputRef.current?.click()}
                >
                  <Upload className="w-3.5 h-3.5 mr-1.5" />
                  Unggah Selfie
                </Button>
              </div>
            </>
          ) : (
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-navy">
                Alternatif: Unggah Foto Selfie
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={() => fallbackInputRef.current?.click()}
                >
                  <Upload className="w-3.5 h-3.5 mr-1.5" />
                  Pilih / Ambil Foto Selfie
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={startCamera}
                >
                  Coba Kamera Lagi
                </Button>
              </div>
            </div>
          )}

          <input
            ref={fallbackInputRef}
            type="file"
            accept="image/*"
            capture="user"
            onChange={handleFallbackFile}
            className="hidden"
          />
        </div>
      )}
    </div>
  );
};
