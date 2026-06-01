import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const GOOGLE_PLACES_URL =
  "https://maps.googleapis.com/maps/api/place/nearbysearch/json";

interface GooglePlace {
  place_id: string;
  name: string;
  geometry: { location: { lat: number; lng: number } };
  vicinity: string;
  rating?: number;
  user_ratings_total?: number;
  price_level?: number;
  types?: string[];
}

// Google Places API 호출 → 주변 식당 목록 + next_page_token 반환
async function fetchNearbyFromGoogle(
  lat: string,
  lng: string,
  pageToken?: string,
) {
  const url = new URL(GOOGLE_PLACES_URL);
  url.searchParams.set("key", process.env.GOOGLE_MAPS_API_KEY!);
  url.searchParams.set("language", "ko");

  if (pageToken) {
    // Google이 pageToken 생성까지 2초 딜레이 필요 — 너무 빨리 호출하면 INVALID_REQUEST
    await new Promise((resolve) => setTimeout(resolve, 2000));
    url.searchParams.set("pagetoken", pageToken);
  } else {
    url.searchParams.set("location", `${lat},${lng}`);
    url.searchParams.set("radius", "500");
    url.searchParams.set("type", "restaurant");
  }

  const res = await fetch(url.toString());
  const data = await res.json();

  if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
    throw new Error(data.status);
  }

  return {
    places: (data.results ?? []) as GooglePlace[],
    nextPageToken: (data.next_page_token ?? null) as string | null,
  };
}

// 있으면 별점/리뷰수 업데이트, 없으면 새로 저장
async function upsertRestaurants(places: GooglePlace[]) {
  await Promise.all(
    places.map((place) =>
      prisma.restaurant.upsert({
        where: { place_id: place.place_id },
        create: {
          place_id: place.place_id,
          name: place.name,
          lat: place.geometry.location.lat,
          lng: place.geometry.location.lng,
          address: place.vicinity,
          rating: place.rating ?? null,
          user_ratings_total: place.user_ratings_total ?? null,
          price_level: place.price_level ?? null,
          types: place.types ? JSON.stringify(place.types) : null,
        },
        update: {
          rating: place.rating ?? null,
          user_ratings_total: place.user_ratings_total ?? null,
        },
      }),
    ),
  );
}

// 좌표를 소수점 2자리로 반올림해서 같은 구역으로 묶음 (약 1km 단위)
function roundCoord(value: string) {
  return Math.round(parseFloat(value) * 100) / 100;
}

// GET /api/places/nearby?lat=37.5&lng=126.9
// GET /api/places/nearby?lat=37.5&lng=126.9&pageToken=토큰값 (더보기)
export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");
  const pageToken = searchParams.get("pageToken") ?? undefined;

  if (!lat || !lng) {
    return NextResponse.json(
      { error: "lat, lng는 필수입니다." },
      { status: 400 },
    );
  }

  const roundedLat = roundCoord(lat);
  const roundedLng = roundCoord(lng);

  try {
    // 더보기 요청이 아닐 때만 캐시 확인
    if (!pageToken) {
      const cached = await prisma.restaurant.findMany({
        where: {
          lat: { gte: roundedLat - 0.01, lte: roundedLat + 0.01 },
          lng: { gte: roundedLng - 0.01, lte: roundedLng + 0.01 },
        },
        select: {
          id: true,
          place_id: true,
          name: true,
          lat: true,
          lng: true,
          address: true,
          rating: true,
          user_ratings_total: true,
          price_level: true,
          types: true,
          photo_url: true,
        },
      });

      if (cached.length > 0) {
        console.log(`[places/nearby] DB 캐시 반환 - ${cached.length}개`);
        const serialized = cached.map((r) => ({ ...r, id: r.id.toString() }));
        return NextResponse.json({ results: serialized, nextPageToken: null });
      }
    }

    const { places, nextPageToken } = await fetchNearbyFromGoogle(
      lat,
      lng,
      pageToken,
    );
    console.log(`[places/nearby] Google API 호출 완료 - ${places.length}개`);
    await upsertRestaurants(places);
    console.log(`[places/nearby] DB 저장 완료`);

    // DB에서 다시 꺼내서 반환 (photo_url 포함)
    const results = await prisma.restaurant.findMany({
      where: { place_id: { in: places.map((p) => p.place_id) } },
      select: {
        id: true,
        place_id: true,
        name: true,
        lat: true,
        lng: true,
        address: true,
        rating: true,
        user_ratings_total: true,
        price_level: true,
        types: true,
        photo_url: true,
      },
    });

    const serialized = results.map((r) => ({ ...r, id: r.id.toString() }));

    return NextResponse.json({ results: serialized, nextPageToken });
  } catch (error) {
    console.error("[/api/places/nearby]", error);
    return NextResponse.json(
      { error: "서버 오류가 발생했습니다." },
      { status: 500 },
    );
  }
}
