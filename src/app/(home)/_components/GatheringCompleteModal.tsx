"use client";

import { useRouter } from "next/navigation";
import CompleteModal from "@/components/Modal/CompleteModal";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { clearCreatedId } from "@/store/slices/gatheringSlice";

function GatheringCompleteModal() {
  const router = useRouter();
  const createdId = useSelector(
    (state: RootState) => state.gathering.createdId,
  );
  const dispatch = useDispatch();

  const close = () => dispatch(clearCreatedId());

  const goToMyGathering = () => {
    close();
    router.push(`/${createdId}`);
  };

  return (
    <CompleteModal
      isOpen={!!createdId}
      onClose={close}
      title="모임 등록 완료"
      variant={"success"}
      description="모임 등록이 완료되었습니다."
      buttonLabel={"내 모임 바로가기"}
      buttonOnClick={goToMyGathering}
    />
  );
}

export default GatheringCompleteModal;
