import { prisma } from "@/app/lib/prisma"
import { runWorkflow } from "@/app/lib/workflow"

export async function POST(req: Request) {
  const body = await req.json()

  const event = await prisma.event.create({
    data: body
  })

  await runWorkflow(event)

  return Response.json({ success: true, event })
}

export async function GET() {
  return Response.json({
    status: "API working"
  })
}