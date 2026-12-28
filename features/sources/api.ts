import { api } from "@/services/api";
import type { SmsMessage } from "./sms/filter";

export const sendSms = (messages: SmsMessage[]) => api.post("/sms/sync", { messages });
