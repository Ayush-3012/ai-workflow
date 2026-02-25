import { analyzeLead } from "./ai"
import { sendWhatsApp } from "../services/whatsapp"
import { prisma } from "./prisma"

export async function runWorkflow(event: any) {

  const ai = await analyzeLead(event.message)

  await prisma.event.update({
    where: { id: event.id },
    data: {
      score: ai.score,
      intent: ai.intent
    }
  })

  if (ai.score > 7) {
    await sendWhatsApp(event.phone, "High interest lead detected.")
  } else {
    await sendWhatsApp(event.phone, "Thanks for contacting us.")
  }
}