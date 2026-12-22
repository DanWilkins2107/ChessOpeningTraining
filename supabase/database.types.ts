export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      daily_tests: {
        Row: {
          day: string
          line_index: number
          lines: Json
          move_index: number
          owner_id: string
          results: Json
          score: number | null
        }
        Insert: {
          day: string
          line_index?: number
          lines: Json
          move_index?: number
          owner_id?: string
          results?: Json
          score?: number | null
        }
        Update: {
          day?: string
          line_index?: number
          lines?: Json
          move_index?: number
          owner_id?: string
          results?: Json
          score?: number | null
        }
        Relationships: []
      }
      folders: {
        Row: {
          created_at: string
          id: string
          name: string
          owner_id: string
          parent_id: string | null
          position: number
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          owner_id?: string
          parent_id?: string | null
          position: number
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          owner_id?: string
          parent_id?: string | null
          position?: number
        }
        Relationships: [
          {
            foreignKeyName: "folders_parent_id_owner_id_fkey"
            columns: ["parent_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "folders"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      move_trees: {
        Row: {
          created_at: string
          folder_id: string | null
          id: string
          moves: Json
          name: string
          owner_id: string
          position: number
          side: string
        }
        Insert: {
          created_at?: string
          folder_id?: string | null
          id?: string
          moves?: Json
          name: string
          owner_id?: string
          position: number
          side: string
        }
        Update: {
          created_at?: string
          folder_id?: string | null
          id?: string
          moves?: Json
          name?: string
          owner_id?: string
          position?: number
          side?: string
        }
        Relationships: [
          {
            foreignKeyName: "move_trees_folder_id_owner_id_fkey"
            columns: ["folder_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "folders"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      profiles: {
        Row: {
          animate_pieces: boolean
          show_move_hints: boolean
          user_id: string
        }
        Insert: {
          animate_pieces?: boolean
          show_move_hints?: boolean
          user_id?: string
        }
        Update: {
          animate_pieces?: boolean
          show_move_hints?: boolean
          user_id?: string
        }
        Relationships: []
      }
      training_days: {
        Row: {
          day: string
          moves_trained: number
          owner_id: string
        }
        Insert: {
          day: string
          moves_trained?: number
          owner_id: string
        }
        Update: {
          day?: string
          moves_trained?: number
          owner_id?: string
        }
        Relationships: []
      }
      training_events: {
        Row: {
          correct: boolean
          created_at: string
          day: string
          id: number
          owner_id: string
          position: string
          san: string
          side: string
        }
        Insert: {
          correct: boolean
          created_at?: string
          day: string
          id?: never
          owner_id: string
          position: string
          san: string
          side: string
        }
        Update: {
          correct?: boolean
          created_at?: string
          day?: string
          id?: never
          owner_id?: string
          position?: string
          san?: string
          side?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_training_result: {
        Args: { confidence: number; correct: boolean; max_confidence: number }
        Returns: number
      }
      delete_own_account: { Args: never; Returns: undefined }
      get_confidences: {
        Args: never
        Returns: {
          confidence: number
          position: string
          san: string
          side: string
        }[]
      }
      get_repertoire: { Args: never; Returns: Json }
      move_folder: {
        Args: { id: string; parent_id: string; position: number }
        Returns: undefined
      }
      move_move_tree: {
        Args: { folder_id: string; id: string; position: number }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const

