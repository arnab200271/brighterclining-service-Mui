import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://cfdqoqxmbjevaotjvqnc.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNmZHFvcXhtYmpldmFvdGp2cW5jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg0NjI2NDIsImV4cCI6MjA3NDAzODY0Mn0.I9nts_8aI4vMGvH5YNgl9KVsxJli9QsSE6PwTdm6Jv4";
export const supabase = createClient(supabaseUrl, supabaseKey);
