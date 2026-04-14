export interface PostIt {
  id: string
  title: string
  content: string
  color: string
  createdAt: string
  updatedAt: string
  isPinned: boolean
  tags: string[]
}
