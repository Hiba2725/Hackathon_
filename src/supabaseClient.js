import { createClient } from '@supabase/supabase-js' 
const supabaseUrl = "https://hircgysyzpxzsmjmoodk.supabase.co" 
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhpcmNneXN5enB4enNtam1vb2RrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3NDc1MDIsImV4cCI6MjA4NTMyMzUwMn0.kqG-b2E0Ea4X45Cwlf8ZR77m_s--RLV8rXsv0J4zuwc" 
export const supabase = createClient(
      supabaseUrl, 
  supabaseAnonKey 
)