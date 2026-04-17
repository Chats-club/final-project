import React, { useState, useEffect } from "react";

function AvatarUpload() {
  const [image, setImage] = useState(null);

  // load lại ảnh khi render
  useEffect(() => {
    const savedImage = localStorage.getItem("avatar");
    if (savedImage) {
      setImage(savedImage);
    }
  }, []);

  const handleChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setImage(reader.result);

        // ✅ lưu vào localStorage
        localStorage.setItem("avatar", reader.result);
      };

      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      <input
        type="file"
        id="upload"
        hidden
        accept="image/*"
        onChange={handleChange}
      />

      <label htmlFor="upload" style={{ cursor: "pointer" }}>
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: "50%",
            overflow: "hidden",
            border: "2px dashed #ccc",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {image ? (
            <img
              src={image}
              alt="avatar"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <span>Upload</span>
          )}
        </div>
      </label>
    </div>
  );
}

export default AvatarUpload;