import { NextResponse } from "next/server";

// Venue coordinates for Diamond Banquet Hall, Mumbra
const VENUE_COORDINATES = {
  lat: 19.17157,
  lng: 73.02289,
  zoom: 15.5,
};

export async function GET() {
  const token = process.env.MAPBOX_TOKEN;
  const style = process.env.MAPBOX_STYLE || "mapbox/outdoors-v12";

  if (!token) {
    return NextResponse.json(
      { error: "Mapbox token not configured" },
      { status: 404 }
    );
  }

  const { lng, lat, zoom } = VENUE_COORDINATES;
  const mapboxUrl = `https://api.mapbox.com/styles/v1/${style}/static/pin-l+8C6F3D(${lng},${lat})/${lng},${lat},${zoom},0,0/720x360@2x?access_token=${token}&attribution=false&logo=false`;

  try {
    const response = await fetch(mapboxUrl, {
      next: { revalidate: 86400 }, // Cache on edge/server for 24h
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to load map from Mapbox API" },
        { status: response.status }
      );
    }

    const contentType = response.headers.get("content-type") || "image/png";
    const arrayBuffer = await response.arrayBuffer();

    return new Response(arrayBuffer, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
      },
    });
  } catch (error) {
    console.error("Mapbox proxy error in Next.js:", error);
    return NextResponse.json(
      { error: "Internal server error fetching map" },
      { status: 500 }
    );
  }
}
