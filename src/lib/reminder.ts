const reminderChoices = [7, 14, 30, 60] as const;

export type ReminderLeadDays = (typeof reminderChoices)[number];

export function reminderLeadDays(value: unknown): ReminderLeadDays | null {
  return typeof value === "number" && reminderChoices.includes(value as ReminderLeadDays) ? (value as ReminderLeadDays) : null;
}

export function reminderOptions() {
  return reminderChoices;
}
