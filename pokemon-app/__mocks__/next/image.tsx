// __mocks__/next/image.tsx
/* eslint-disable @next/next/no-img-element */
import React from "react";

const NextImage: React.FC<React.ImgHTMLAttributes<HTMLImageElement>> = ({
  alt = "",
  ...props
}) => <img {...props} alt={alt} role="img" />;

export default NextImage;