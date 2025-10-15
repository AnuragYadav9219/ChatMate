import React, { useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

const UserReelCard = ({ src, username = "@CodeLikeFun", likes = "1.2k" }) => {
  const videoRef = useRef();
  const [isPlaying, setIsPlaying] = useState(true);

  const handleVideoClick = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center">
      {/* Video */}
      <video
        ref={videoRef}
        src={src}
        className="w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        onClick={handleVideoClick}
      />

      {/* Overlay: username and likes */}
      <div className="absolute bottom-10 left-5 text-white">
        <p className="font-bold text-lg">{username}</p>
        <p className="text-sm opacity-80">{likes} ❤️</p>
      </div>

      {/* Play/Pause Icon */}
      <div
        className="absolute inset-0 flex items-center justify-center text-white text-4xl opacity-70"
        onClick={handleVideoClick}
      >
        {isPlaying ? <></> : <Play size={64} />}
      </div>
    </div>
  );
};

export default UserReelCard;
