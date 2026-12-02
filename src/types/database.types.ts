export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.1";
  };
  public: {
    Tables: {
      students: {
        Row: {
          birth_date: string | null;
          classroom_id: string;
          created_at: string;
          id: string;
          name: string;
          registration: string;
          status: string;
          updated_at: string;
        };
        Insert: {
          birth_date?: string | null;
          classroom_id: string;
          created_at?: string;
          id?: string;
          name: string;
          registration: string;
          status?: string;
          updated_at?: string;
        };
        Update: {
          birth_date?: string | null;
          classroom_id?: string;
          created_at?: string;
          id?: string;
          name?: string;
          registration?: string;
          status?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
