"use server";

import { getAuthUser } from "@/lib/auth";
import { createGathering } from "@/data-access/createGathering";
import { RestaurantValue } from "@/app/create-gathering/_types";

type CreateGatheringActionInput = {
  restaurant: RestaurantValue;
  meeting_at: string;
  max_members: number;
  intro: string;
};

type CreateGatheringActionResult =
  | { success: true; id: string }
  | { success: false; error: string };

export async function createGatheringAction(
  input: CreateGatheringActionInput,
): Promise<CreateGatheringActionResult> {
  const userId = await getAuthUser();
  if (!userId) {
    return { success: false, error: "인증이 필요합니다." };
  }

  const { restaurant, meeting_at, max_members, intro } = input;

  if (!restaurant || !meeting_at || !max_members || !intro) {
    return { success: false, error: "필수 값이 누락됐습니다." };
  }

  const meetingAt = new Date(meeting_at);
  if (isNaN(meetingAt.getTime())) {
    return { success: false, error: "날짜 형식이 올바르지 않습니다." };
  }
  if (meetingAt < new Date()) {
    return { success: false, error: "과거 날짜는 선택할 수 없습니다." };
  }

  const maxMembers = Number(max_members);
  if (isNaN(maxMembers) || maxMembers < 2 || maxMembers > 8) {
    return { success: false, error: "인원은 2~8명 사이여야 합니다." };
  }

  const { placeId, name, lat, lng } = restaurant;
  if (!placeId || !name || lat == null || lng == null) {
    return { success: false, error: "식당 정보가 올바르지 않습니다." };
  }

  try {
    const gathering = await createGathering({
      hostUserId: userId,
      title: name,
      description: intro,
      meetingAt,
      maxMembers,
      placeId,
      placeName: name,
      placeLat: lat,
      placeLng: lng,
    });

    return { success: true, id: gathering.id.toString() };
  } catch (error) {
    console.error("[createGatheringAction]", error);
    return { success: false, error: "모임 생성에 실패했습니다." };
  }
}
