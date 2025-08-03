import React, { useState } from 'react';

interface ImageItem {
  id: number;
  main: string;
  alt: string;
}

const images: ImageItem[] = Array.from({ length: 9 }, (_, i) => ({
  id: i,
  main: `/assets/img${i + 1}-main.jpg`,
  alt: `/assets/img${i + 1}-alt.jpg`,
}));

const ImageGrid: React.FC = () => {
  const [imageStates, setImageStates] = useState(
    images.map(() => ({
      isAlt: false,
      scale: 1,
    }))
  );

  const handleClick = (index: number) => {
    setImageStates((prev) =>
      prev.map((state, i) => {
        if (i !== index) return state;
        const newScale = Math.min(state.scale * 1.2, 2);
        return {
          isAlt: !state.isAlt,
          scale: parseFloat(newScale.toFixed(2)),
        };
      })
    );
  };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 150px)',
        gap: '10px',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: '50px',
      }}
    >
      {images.map((img, i) => (
        <img
          key={img.id}
          src={imageStates[i].isAlt ? img.alt : img.main}
          onClick={() => handleClick(i)}
          style={{
            width: '150px',
            height: '150px',
            objectFit: 'cover',
            cursor: 'pointer',
            transform: `scale(${imageStates[i].scale})`,
            transition: 'transform 0.3s ease',
          }}
          alt={`Image ${i + 1}`}
        />
      ))}
    </div>
  );
};

export default ImageGrid;
