import React, { useState, useEffect } from "react";

const ImageUpload = ({ onUpload }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [error, setError] = useState(null);

  const validateFile = (file) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!allowedTypes.includes(file.type)) {
      return "Please select an image file (JPEG, PNG, WEBP, or GIF).";
    }

    if (file.size > maxSize) {
      return `File is too large (${(file.size / 1024 / 1024).toFixed(2)}MB). Max size is 5MB.`;
    }

    return null;
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validationError = validateFile(file);

    if (validationError) {
      setError(validationError);
      setSelectedFile(null);

      // Cleanup previous preview if any
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
      }
    } else {
      setError(null);
      setSelectedFile(file);

      // Revoke the old URL before generating a new one
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }

      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedFile || error) return;

    const formData = new FormData();
    formData.append("image", selectedFile);

    onUpload(formData);
  };

  // Cleanup on unmount or when previewUrl changes
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit}>
        <div style={styles.inputGroup}>
          <label htmlFor="image-input" style={styles.label}>
            Select Image
          </label>
          <input
            id="image-input"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={styles.input}
          />
        </div>

        {error && <p style={styles.error}>{error}</p>}

        {previewUrl && (
          <div style={styles.previewContainer}>
            <img src={previewUrl} alt="Preview" style={styles.previewImage} />
          </div>
        )}

        <button
          type="submit"
          disabled={!selectedFile || !!error}
          style={{
            ...styles.button,
            backgroundColor: !selectedFile || !!error ? "#ccc" : "#007bff",
            cursor: !selectedFile || !!error ? "not-allowed" : "pointer",
          }}
        >
          Upload Image
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    padding: "1rem",
    border: "1px solid #ddd",
    borderRadius: "8px",
    maxWidth: "400px",
    margin: "1rem 0",
    backgroundColor: "#f9f9f9",
    color: "#333",
  },
  inputGroup: {
    marginBottom: "1rem",
  },
  label: {
    display: "block",
    marginBottom: "0.5rem",
    fontWeight: "bold",
  },
  input: {
    width: "100%",
  },
  error: {
    color: "#d9534f",
    fontSize: "0.875rem",
    marginTop: "0.5rem",
    fontWeight: "500",
  },
  previewContainer: {
    marginTop: "1rem",
    marginBottom: "1rem",
    width: "100%",
    height: "200px",
    border: "1px solid #eee",
    borderRadius: "4px",
    overflow: "hidden",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  previewImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  button: {
    width: "100%",
    padding: "0.75rem",
    border: "none",
    borderRadius: "4px",
    color: "white",
    fontWeight: "bold",
    transition: "background-color 0.2s",
  },
};

export default ImageUpload;
