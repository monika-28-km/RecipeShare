import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const FeedbackForm = () => {
  const navigate = useNavigate();
  const [rating, setRating] = useState(null);
  const [selectedTags, setSelectedTags] = useState([]);
  const [comment, setComment] = useState("");
  const [photo, setPhoto] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const tagOptions = [
    "Easy to Cook",
    "Quick Prep",
    "Healthy Choice",
    "Flavorful",
    "Restaurant Quality",
  ];

  const handleTagClick = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handlePhotoChange = (e) => {
    if (e.target.files[0]) {
      setPhoto(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => navigate("/recipes"), 2000); // redirect to recipes page after 2s
  };

  const styles = {
    page: {
      minHeight: "100vh",
      width: "190%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background:
        "linear-gradient(135deg, #fff0e1, #ffe6cc, #ffd1b3, #ffc2a1, #ffab91, #ffccbc)",
      backgroundSize: "500% 500%",
      animation: "gradientShift 12s ease infinite",
      fontFamily: "Poppins, sans-serif",
      padding: "100px 20px",
      boxSizing: "border-box",
    },
    formContainer: {
      width: "100%",
      maxWidth: "700px",
      backgroundColor: "rgba(255,255,255,0.97)",
      borderRadius: "20px",
      padding: "40px",
      textAlign: "center",
      boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
      transition: "transform 0.3s ease",
    },
    heading: {
      fontSize: "2rem",
      fontWeight: "600",
      color: "#e65100",
      marginBottom: "10px",
    },
    subtext: {
      fontSize: "15px",
      color: "#666",
      marginBottom: "25px",
      lineHeight: "1.6",
    },
    label: {
      display: "block",
      textAlign: "left",
      fontWeight: "bold",
      color: "#333",
      marginTop: "20px",
      marginBottom: "5px",
    },
    ratingContainer: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: "10px",
    },
    ratingButton: (selected) => ({
      flex: "1",
      margin: "0 5px",
      padding: "10px 0",
      borderRadius: "10px",
      border: selected ? "2px solid #ff7043" : "1px solid #ccc",
      backgroundColor: selected ? "#ffe0cc" : "#f9f9f9",
      color: selected ? "#d84315" : "#555",
      fontWeight: "500",
      cursor: "pointer",
      transition: "0.2s",
    }),
    tags: {
      display: "flex",
      flexWrap: "wrap",
      gap: "8px",
      marginTop: "10px",
    },
    tag: (selected) => ({
      padding: "6px 12px",
      borderRadius: "20px",
      border: selected ? "2px solid #ff7043" : "1px solid #ccc",
      backgroundColor: selected ? "#ffe0cc" : "#f9f9f9",
      cursor: "pointer",
      fontSize: "13px",
      transition: "0.2s",
    }),
    textarea: {
      width: "100%",
      borderRadius: "10px",
      border: "1px solid #ccc",
      padding: "10px",
      minHeight: "90px",
      resize: "vertical",
      marginTop: "5px",
    },
    photoPreview: {
      maxWidth: "100%",
      marginTop: "10px",
      borderRadius: "10px",
    },
    button: {
      marginTop: "25px",
      padding: "12px 22px",
      border: "none",
      borderRadius: "10px",
      backgroundColor: "#ff7043",
      color: "white",
      fontSize: "16px",
      cursor: "pointer",
      transition: "0.3s",
    },
  };

  return (
    <div style={styles.page}>
      <style>
        {`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}
      </style>

      {!submitted ? (
        <form style={styles.formContainer} onSubmit={handleSubmit}>
          <h2 style={styles.heading}>Share Your Feedback</h2>
          <p style={styles.subtext}>
            We value your taste! Tell us how your cooking experience went —
            what you loved, what you’d tweak, or ideas to make this recipe even
            better. Every detail helps us improve!
          </p>

          {/* Rating */}
          <label style={styles.label}>Rate Your Experience:</label>
          <div style={styles.ratingContainer}>
            {[1, 2, 3, 4, 5].map((num) => (
              <div
                key={num}
                style={styles.ratingButton(rating === num)}
                onClick={() => setRating(num)}
              >
                {["Poor", "Fair", "Good", "Very Good", "Excellent"][num - 1]}
              </div>
            ))}
          </div>

          {/* Tags */}
          <label style={styles.label}>Tags:</label>
          <div style={styles.tags}>
            {tagOptions.map((tag) => (
              <span
                key={tag}
                style={styles.tag(selectedTags.includes(tag))}
                onClick={() => handleTagClick(tag)}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Comment */}
          <label style={styles.label}>Your Comments:</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your feedback..."
            style={styles.textarea}
          />

          {/* Photo Upload */}
          <label style={styles.label}>Share Your Dish:</label>
          <input type="file" accept="image/*" onChange={handlePhotoChange} />
          {photo && <img src={photo} alt="Preview" style={styles.photoPreview} />}

          <button type="submit" style={styles.button}>
            Submit Feedback
          </button>
        </form>
      ) : (
        <div style={styles.formContainer}>
          <h2 style={styles.heading}>Thank You for Your Feedback!</h2>
          <p style={styles.subtext}>
            Your thoughts help us cook up better recipes for everyone. Redirecting you
            to our recipes page...
          </p>
        </div>
      )}
    </div>
  );
};

export default FeedbackForm;