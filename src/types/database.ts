export interface Profile {
  id: string;
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Workout {
  id: string;
  user_id: string;
  name: string;
  notes: string | null;
  started_at: string;
  completed_at: string | null;
  duration_minutes: number | null;
  created_at: string;
  updated_at: string;
}

export interface Exercise {
  id: string;
  user_id: string | null;
  name: string;
  description: string | null;
  muscle_group: string;
  equipment: string | null;
  is_system: boolean;
  created_at: string;
  updated_at: string;
}

export interface WorkoutExercise {
  id: string;
  workout_id: string;
  exercise_id: string;
  sort_order: number;
  notes: string | null;
  created_at: string;
}

export interface ExerciseSet {
  id: string;
  workout_exercise_id: string;
  set_number: number;
  reps: number | null;
  weight_kg: number | null;
  duration_seconds: number | null;
  distance_meters: number | null;
  rpe: number | null;
  completed: boolean;
  notes: string | null;
  created_at: string;
}

export interface Supplement {
  id: string;
  user_id: string;
  name: string;
  dosage: number;
  dosage_unit: string;
  frequency: string;
  time_of_day: string | null;
  notes: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SupplementLog {
  id: string;
  user_id: string;
  supplement_id: string;
  taken_at: string;
  dosage: number;
  dosage_unit: string;
  notes: string | null;
  created_at: string;
}

// Database wrapper type for Supabase
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "created_at" | "updated_at">;
        Update: Partial<Omit<Profile, "id">>;
      };
      workouts: {
        Row: Workout;
        Insert: Omit<Workout, "id" | "created_at" | "updated_at">;
        Update: Partial<Omit<Workout, "id" | "user_id">>;
      };
      exercises: {
        Row: Exercise;
        Insert: Omit<Exercise, "id" | "created_at" | "updated_at">;
        Update: Partial<Omit<Exercise, "id">>;
      };
      workout_exercises: {
        Row: WorkoutExercise;
        Insert: Omit<WorkoutExercise, "id" | "created_at">;
        Update: Partial<Omit<WorkoutExercise, "id" | "workout_id">>;
      };
      exercise_sets: {
        Row: ExerciseSet;
        Insert: Omit<ExerciseSet, "id" | "created_at">;
        Update: Partial<Omit<ExerciseSet, "id" | "workout_exercise_id">>;
      };
      supplements: {
        Row: Supplement;
        Insert: Omit<Supplement, "id" | "created_at" | "updated_at">;
        Update: Partial<Omit<Supplement, "id" | "user_id">>;
      };
      supplement_logs: {
        Row: SupplementLog;
        Insert: Omit<SupplementLog, "id" | "created_at">;
        Update: Partial<Omit<SupplementLog, "id" | "user_id">>;
      };
    };
  };
}
