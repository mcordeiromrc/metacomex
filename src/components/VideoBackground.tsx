import { useState, useEffect } from 'react';

const videos = [
  '/2231802-uhd_3840_2160_30fps.mp4',
  '/5696874-hd_1920_1080_30fps.mp4',
  '/6618033-uhd_3840_2160_24fps.mp4',
  '/istockphoto-150487536-640_adpp_is.mp4',
  '/istockphoto-2194813689-640_adpp_is.mp4'
];

export function VideoBackground() {
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev: number) => (prev + 1) % videos.length);
    }, 5000); // 5 segundos por vídeo para uma transição mais rápida

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {videos.map((video, index) => (
        <video
          key={video}
          src={video}
          autoPlay
          muted
          loop
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ zIndex: index === currentIndex ? 1 : 0 }}
        />
      ))}
      {/* Overlay gradiente para melhor legibilidade do texto */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a5f]/80 to-[#1e3a5f]/60 z-10" />
    </div>
  );
}
