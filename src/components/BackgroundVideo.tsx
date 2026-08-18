import React, { RefObject } from 'react';

interface BackgroundVideoProps {
  videoRef: RefObject<HTMLVideoElement | null>;
}

export const BackgroundVideo: React.FC<BackgroundVideoProps> = ({ videoRef }) => {
  const VIDEO_URL =
    'https://d8j0ntlcm91z4.cloudfront.net/user_39ca84eAE1ODL9hbR5VhoEj8tBf/hf_20260613_120544_a609e0c2-e52d-4bd5-b10f-b66ac51f1965.mp4';

  return (
    <div id="video-layer">
      <video
        ref={videoRef}
        id="bg-video"
        loop
        muted
        playsInline
        preload="auto"
        src={VIDEO_URL}
      />
    </div>
  );
};
