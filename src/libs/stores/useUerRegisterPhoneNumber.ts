import { create } from "zustand";

interface Props {
	phone_number: string;
	setPhoneNumber: (phone_number: string) => void;
}

export const useRegisterPhoneNumberStore = create<Props>((set) => ({
	phone_number: "",
	setPhoneNumber: (phone_number: string) => set({ phone_number }),
}));
