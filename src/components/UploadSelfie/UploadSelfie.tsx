import React, { useState, useRef, useEffect } from "react";
import api from "../../api";
import type { Recommendation, RecommendationResponse } from "../../types";
import styles from "./UploadSelfie.module.scss";

const UploadSelfie: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Ensure the camera starts after the modal renders
  useEffect(() => {
    if (!showCamera) return;

    if (!navigator.mediaDevices?.getUserMedia) {
      alert("Camera is not supported in this browser.");
      setShowCamera(false);
      return;
    }

    let active = true;
    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
        });
        if (!active) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          try {
            await videoRef.current.play();
          } catch (_) {
            /* ignore autoplay issues; user interacted via button */
          }
        }
      } catch (err) {
        console.error("getUserMedia error", err);
        alert(
          "Unable to access camera. Check permissions and HTTPS/localhost."
        );
        setShowCamera(false);
      }
    })();

    return () => {
      active = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, [showCamera]);

  // Open camera modal
  const handleOpenCamera = async () => {
    setCapturedImage(null);
    setShowCamera(true);
  };

  // Capture image from video
  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 512;
      canvas.height = video.videoHeight || 512;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg");
        setCapturedImage(dataUrl);
        // Convert dataURL to File
        fetch(dataUrl)
          .then((res) => res.arrayBuffer())
          .then((buf) => {
            const file = new File([buf], "selfie.jpg", { type: "image/jpeg" });
            setFile(file);
          });
      }
    }
    // Stop camera and close modal
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setShowCamera(false);
  };

  // Close camera and stop stream
  const handleCloseCamera = () => {
    setShowCamera(false);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    try {
      const res = await api.post<RecommendationResponse>(
        "/users/1/recommendations",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setRecommendations(res.data.recommendations);
    } catch (err) {
      console.error("Error fetching recommendations:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.uploadSelfie}>
      <div className={styles.header}>
        <h2 className={styles.title}>AI Fashion Recommendations</h2>
        <p className={styles.description}>
          Upload a selfie or take a photo to get personalized fashion
          recommendations
        </p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <label className={styles.fileLabel}>
            <span>📁</span>
            Choose Photo
            <input
              className={styles.fileInput}
              type="file"
              accept="image/*"
              capture="user"
              onChange={(e) => {
                setFile(e.target.files?.[0] || null);
                setCapturedImage(null);
              }}
            />
          </label>
          <button
            type="button"
            onClick={handleOpenCamera}
            className={styles.cameraButton}
          >
            <span>📸</span>
            Take Selfie
          </button>
        </div>

        {capturedImage && (
          <div className={styles.preview}>
            <img
              src={capturedImage}
              alt="Captured selfie"
              className={styles.previewImage}
            />
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !file}
          className={styles.submitButton}
        >
          {loading ? "✨ Analyzing..." : "🎯 Get Recommendations"}
        </button>
      </form>

      {/* Camera Modal */}
      {showCamera && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={styles.video}
            />
            <div className={styles.modalButtons}>
              <button onClick={handleCapture} className={styles.captureButton}>
                📸 Capture
              </button>
              <button
                onClick={handleCloseCamera}
                className={styles.cancelButton}
              >
                ❌ Cancel
              </button>
            </div>
            <canvas ref={canvasRef} style={{ display: "none" }} />
          </div>
        </div>
      )}

      {recommendations.length > 0 && (
        <div className={styles.recommendations}>
          <h3 className={styles.recommendationsTitle}>
            ✨ Your Personalized Recommendations
          </h3>
          <div className={styles.grid}>
            {recommendations.map((rec) => (
              <div key={rec.id} className={styles.card}>
                <img
                  src={rec.product.image_url}
                  alt={rec.product.name}
                  className={styles.cardImage}
                />
                <div className={styles.cardTitle}>{rec.product.name}</div>
                <div className={styles.cardPrice}>${rec.product.price}</div>
                <p className="text-sm text-gray-600 mt-1">{rec.reason}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadSelfie;
