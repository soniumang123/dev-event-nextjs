import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  cacheComponents : true,
  typescript:{
    ignoreBuildErrors:true,
  },
  turbopack: {
    root: __dirname,
  },
  images:{
    remotePatterns:[
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol : 'https',
        hostname :'res.cloudinary.com'
      },
    ]
  }
};

export default nextConfig;
