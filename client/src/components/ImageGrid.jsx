import React from 'react';

function ImageGrid({ images, selectedImages, onSelect }) {
  if (!images) {
    return <div className="loading">Loading images...</div>;
  }

  if (images.length === 0) {
    return <p className="empty-message">No images to display. Try a new search!</p>;
  }

  return (
    <div className="image-grid">
      {images.map((image) => (
        <div key={image.id} className="image-item">
          <img
            src={image.urls.small}
            alt={image.alt_description}
          />
          <input
            type="checkbox"
            className="image-checkbox"
            checked={selectedImages.includes(image.id)}
            onChange={() => onSelect(image.id)}
            aria-label={`Select image ${image.id}`}
          />
        </div>
      ))}
    </div>
  );
}

export default ImageGrid;