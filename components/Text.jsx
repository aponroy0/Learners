"use client";

import { toast } from "sonner";

export default function Text() {
  function handleToast(mode) {
    mode
      ? toast.success("This is a success toast!")
      : toast.error("This is an error toast!");
  }
  return (
    <button
      className="bg-blue-500 text-white px-4 py-2 rounded"
      onClick={() => handleToast(false)}
    >
      Test Toast
    </button>
  );
}
