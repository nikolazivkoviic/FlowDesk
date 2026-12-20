export interface Task {
  id: number
  title: string
  description: string | null
  status: "todo" | "in_progress" | "done"
  priority: "low" | "medium" | "high"
  project_id: number
  assigned_to: number | null
}