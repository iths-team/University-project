import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep hot-reload output separate from production build artifacts.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  devIndicators: false,
  async redirects() {
    return [
      { source: "/programs", destination: "/academics/", statusCode: 301 },
      { source: "/admissions/scholarships-iths-set", destination: "/iths-set", statusCode: 301 },
      { source: "/partnerships", destination: "/partnerships/university-partners", statusCode: 302 },
      { source: "/academics", destination: "/departments/", statusCode: 301 },
      { source: "/academics/clinical-embryology-art", destination: "/departments/clinical-embryology/", statusCode: 301 },
      { source: "/academics/cancer-biology", destination: "/departments/cancer-biology/", statusCode: 301 },
      { source: "/academics/stem-cell-regenerative-medicine", destination: "/departments/stem-cell-regenerative-medicine/", statusCode: 301 },
      { source: "/academics/nutrigenetics-personalised-nutrition", destination: "/departments/nutrigenetics/", statusCode: 301 },
      { source: "/academics/molecular-medicine", destination: "/departments/molecular-medicine/", statusCode: 301 },
      { source: "/academics/neuroscience", destination: "/departments/neuroscience/", statusCode: 301 },
      { source: "/programs/clinical-embryology", destination: "/departments/clinical-embryology/", statusCode: 301 },
      { source: "/programs/cancer-biology", destination: "/departments/cancer-biology/", statusCode: 301 },
      { source: "/programs/stem-cell-regenerative-medicine", destination: "/departments/stem-cell-regenerative-medicine/", statusCode: 301 },
      { source: "/programs/nutrigenetics-personalized-nutrition", destination: "/departments/nutrigenetics/", statusCode: 301 },
      { source: "/programs/molecular-medicine", destination: "/departments/molecular-medicine/", statusCode: 301 },
      { source: "/programs/neuroscience", destination: "/departments/neuroscience/", statusCode: 301 },
      { source: "/molecular-medicine", destination: "/departments/molecular-medicine/", statusCode: 301 },
      { source: "/msc-neuroscience", destination: "/departments/neuroscience/", statusCode: 301 },
    ];
  },
};

export default nextConfig;
