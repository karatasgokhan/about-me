import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    return [
      // Turkish browsers land on the Turkish page; everyone else gets English.
      {
        source: "/",
        has: [{ type: "header", key: "accept-language", value: "^tr.*" }],
        destination: "/tr",
        permanent: false,
      },
      { source: "/", destination: "/en", permanent: false },
    ];
  },
};

export default config;
