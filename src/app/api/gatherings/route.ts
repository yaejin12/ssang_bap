import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthUser } from "@/lib/auth";

// POST /api/gatherings
export async function POST(req: NextRequest) {
  // 1. 인증
  const userId = await getAuthUser(req);
  if (!userId) {
    return NextResponse.json({ error: "인증이 필요합니다." }, { status: 401 });
  }

  // 2. 요청 파싱
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "잘못된 요청 형식입니다." },
      { status: 400 },
    );
  }

  const { restaurant, meeting_at, max_members, intro } = body;

  // 3. 필수값 체크
  if (!restaurant || !meeting_at || !max_members || !intro) {
    return NextResponse.json(
      { error: "필수 값이 누락됐습니다." },
      { status: 400 },
    );
  }

  // 4. 유효성 검사
  const meetingAt = new Date(meeting_at as string);
  if (isNaN(meetingAt.getTime())) {
    return NextResponse.json(
      { error: "날짜 형식이 올바르지 않습니다." },
      { status: 400 },
    );
  }
  if (meetingAt < new Date()) {
    return NextResponse.json(
      { error: "과거 날짜는 선택할 수 없습니다." },
      { status: 400 },
    );
  }

  const maxMembers = Number(max_members);
  if (maxMembers < 2 || maxMembers > 8) {
    return NextResponse.json(
      { error: "인원은 2~8명 사이여야 합니다." },
      { status: 400 },
    );
  }

  const { placeId, name, lat, lng } = restaurant as Record<string, unknown>;
  if (!placeId || !name || lat == null || lng == null) {
    return NextResponse.json(
      { error: "식당 정보가 올바르지 않습니다." },
      { status: 400 },
    );
  }

  // 5. DB 저장 (트랜잭션으로 묶어서 gathering + member 같이 처리)
  try {
    const gathering = await prisma.$transaction(async (tx) => {
      const created = await tx.gathering.create({
        data: {
          host_user_id: userId,
          title: name as string,
          description: intro as string,
          meeting_at: meetingAt,
          max_members: maxMembers,
          place_id: placeId as string,
          place_name: name as string,
          place_lat: lat as number,
          place_lng: lng as number,
        },
      });

      await tx.gatheringMember.create({
        data: {
          gathering_id: created.id,
          user_id: userId,
          role: 1,
          status: 1,
        },
      });

      return created;
    });

    return NextResponse.json({ id: gathering.id.toString() }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/gatherings]", error);
    return NextResponse.json(
      { error: String(error) },
      { status: 500 },
    );
  }
}
