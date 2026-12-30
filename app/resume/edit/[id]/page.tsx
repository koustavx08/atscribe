import { EditResume } from "@/components/edit-resume"

export default async function EditResumePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <EditResume resumeId={id} />
    </div>
  )
}
