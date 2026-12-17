import { calendarResponse } from "@/lib/ics";
import { lessonCalendar } from "@/lib/lessonCalendar";

/** All lesson days, in Genk and Zonhoven, as a calendar to subscribe to. */
export async function GET() {
  return calendarResponse(await lessonCalendar(), "salsera-cubana-lessen.ics");
}
