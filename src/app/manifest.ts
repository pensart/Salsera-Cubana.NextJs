import type { MetadataRoute } from "next";

/** Lets visitors save the site as an app on their home screen or desktop. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Salsera Cubana",
    short_name: "Salsera Cubana",
    description:
      "Salsa Cubana, Salsa Suelta en Bachata in Genk en Zonhoven: lesdagen, evenementen en contact.",
    lang: "nl-BE",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#171717",
    theme_color: "#000000",
    icons: [
      { src: "/web-app-manifest-192x192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/web-app-manifest-512x512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/web-app-maskable-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Lesdagen", url: "/danslessen/" },
      { name: "Evenementen", url: "/evenementen/" },
    ],
  };
}
