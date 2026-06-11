"use client";

import { motion } from "framer-motion";
import Modal from ".";
import Button from "@/components/Button";

interface CompleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  buttonLabel?: string;
  buttonOnClick?: () => void;
  variant?: "success" | "error";
}

function CompleteModal({
  isOpen,
  onClose,
  title,
  description,
  buttonLabel,
  buttonOnClick,
  variant,
}: CompleteModalProps) {
  const isError = variant === "error";

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col items-center gap-4.5">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.3, ease: "easeOut" }}
          className={`flex h-14 w-14 items-center justify-center rounded-full shadow-md ${
            isError
              ? "bg-error shadow-error/40"
              : "bg-primary shadow-primary/40"
          }`}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
            {isError ? (
              <>
                <motion.path
                  d="M6 6l12 12"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.25, duration: 0.15, ease: "easeOut" }}
                />
                <motion.path
                  d="M18 6L6 18"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.35, duration: 0.15, ease: "easeOut" }}
                />
              </>
            ) : (
              <motion.path
                d="M5 13l4 4L19 7"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.45, duration: 0.4, ease: "easeOut" }}
              />
            )}
          </svg>
        </motion.div>
        <div
          className={`flex flex-col items-center gap-1 text-center w-full ${buttonLabel ? "mb-4.5" : "mb-10"}`}
        >
          <p className="text-[17px] font-bold text-text-primary">{title}</p>
          {description && (
            <p className="text-[14px] text-text-quaternary">{description}</p>
          )}
        </div>
        {buttonLabel && (
          <Button
            type="button"
            onClick={buttonOnClick}
            label={buttonLabel}
            variant="outlined"
            size="md"
            className="border-border text-text-quaternary"
          />
        )}
      </div>
    </Modal>
  );
}

export default CompleteModal;
