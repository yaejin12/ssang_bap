import { prisma } from "@/lib/prisma";

type CreateGatheringInput = {
  hostUserId: bigint;
  title: string;
  description: string;
  meetingAt: Date;
  maxMembers: number;
  placeId: string;
  placeName: string;
  placeLat: number;
  placeLng: number;
};

export async function createGathering(input: CreateGatheringInput) {
  return prisma.$transaction(async (tx) => {
    const created = await tx.gathering.create({
      data: {
        host_user_id: input.hostUserId,
        title: input.title,
        description: input.description,
        meeting_at: input.meetingAt,
        max_members: input.maxMembers,
        place_id: input.placeId,
        place_name: input.placeName,
        place_lat: input.placeLat,
        place_lng: input.placeLng,
      },
    });

    await tx.gatheringMember.create({
      data: {
        gathering_id: created.id,
        user_id: input.hostUserId,
        role: 1,
        status: 1,
      },
    });

    return created;
  });
}
