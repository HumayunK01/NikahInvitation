import { Router, Request, Response } from "express";

const router = Router();

// Venue coordinates for Diamond Banquet Hall, Mumbra
const VENUE_COORDINATES = {
  lat: 19.17157,
  lng: 73.02289,
  zoom: 15.5,
};

// GET /api/map/status - Check if server-side Mapbox is configured
router.get("/status", (req: Request, res: Response) => {
  const hasToken = Boolean(process.env.MAPBOX_TOKEN);
  res.json({
    enabled: hasToken,
  });
});

// GET /api/map - Proxy static Mapbox tile image without exposing token to client
router.get("/", async (req: Request, res: Response) => {
  const token = process.env.MAPBOX_TOKEN;
  const style = process.env.MAPBOX_STYLE || "mapbox/outdoors-v12";

  if (!token) {
    res.status(404).json({ error: "Mapbox token not configured on server" });
    return;
  }

  const { lng, lat, zoom } = VENUE_COORDINATES;
  const mapboxUrl = `https://api.mapbox.com/styles/v1/${style}/static/pin-l+8C6F3D(${lng},${lat})/${lng},${lat},${zoom},0,0/720x360@2x?access_token=${token}&attribution=false&logo=false`;

  try {
    const response = await fetch(mapboxUrl);

    if (!response.ok) {
      res.status(response.status).json({ error: "Failed to load map from Mapbox API" });
      return;
    }

    const contentType = response.headers.get("content-type") || "image/png";
    res.setHeader("Content-Type", contentType);
    res.setHeader("Cache-Control", "public, max-age=86400, s-maxage=86400"); // Cache for 24h

    const arrayBuffer = await response.arrayBuffer();
    res.send(Buffer.from(arrayBuffer));
  } catch (error) {
    console.error("Mapbox proxy error:", error);
    res.status(500).json({ error: "Internal server error fetching map" });
  }
});

export default router;
