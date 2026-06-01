"use client";
import Image from "next/image";
import Modal from ".";

export interface Action {
  label: string;
  iconSrc: string;
  onClick: () => void;
}

interface ActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  actions: Action[];
  title?: string;
}

function ActionModal({ isOpen, onClose, actions, title }: ActionModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <ul>
        {actions.map((action) => (
          <li key={action.label}>
            <button
              type="button"
              onClick={() => {
                action.onClick();
                onClose();
              }}
              className="h-12.5 w-full flex items-center gap-3 text-sm"
            >
              <Image src={action.iconSrc} alt="" width={20} height={20} />
              {action.label}
            </button>
          </li>
        ))}
      </ul>
    </Modal>
  );
}

export default ActionModal;
