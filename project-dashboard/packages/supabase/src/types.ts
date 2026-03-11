export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            tasks: {
                Row: {
                    id: string
                    title: string
                    description: string | null
                    status: "todo" | "in_progress" | "done"
                    user_id: string | null
                    project_id: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    title: string
                    description?: string | null
                    status?: "todo" | "in_progress" | "done"
                    user_id?: string | null
                    project_id?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    title?: string
                    description?: string | null
                    status?: "todo" | "in_progress" | "done"
                    user_id?: string | null
                    project_id?: string | null
                    created_at?: string
                }
            }
            projects: {
                Row: {
                    id: string
                    title: string
                    status: "active" | "completed" | "pending"
                    start_date: string | null
                    end_date: string | null
                    user_id: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    title: string
                    status?: "active" | "completed" | "pending"
                    start_date?: string | null
                    end_date?: string | null
                    user_id?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    title?: string
                    status?: "active" | "completed" | "pending"
                    start_date?: string | null
                    end_date?: string | null
                    user_id?: string | null
                    created_at?: string
                }
            }
            notifications: {
                Row: {
                    id: string
                    user_id: string | null
                    title: string
                    message: string | null
                    read: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id?: string | null
                    title: string
                    message?: string | null
                    read?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string | null
                    title?: string
                    message?: string | null
                    read?: boolean
                    created_at?: string
                }
            }
        }
    }
}
