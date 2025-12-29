import { createClient } from '@supabase/supabase-js';

// Hardcoded for testing
const supabaseUrl = 'https://bsyieawjccerfmluylso.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJzeWllYXdqY2NlcmZtbHV5bHNvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYxMjczNzQsImV4cCI6MjA4MTcwMzM3NH0.Iym_Qfgan4ha2ssRnWHfFF7_lVyvtzUX2BOSnzFgZBQ';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkRLS() {
    console.log("Checking RLS Policies...");
    
    // 1. Try to fetch tasks anonymously (should probably fail or return empty if RLS is on and no anon policy)
    console.log("\n1. Anonymous fetch tasks:");
    const { data: anonData, error: anonError } = await supabase.from('tasks').select('*').limit(1);
    if (anonError) console.error("Anon Error:", anonError);
    else console.log("Anon Data:", anonData);

    // 2. Try to fetch with a made-up user ID (simulating 'eq' without auth context - this tests the query structure, not RLS permissions per se, unless we spoof auth)
    // Note: We can't easily spoof auth without a valid JWT.
    
    // 3. Check public tables
    console.log("\n2. Fetch Crops (Public?):");
    const { data: cropsData, error: cropsError } = await supabase.from('crops').select('*').limit(1);
    if (cropsError) console.error("Crops Error:", cropsError);
    else console.log("Crops Data:", cropsData?.length);

}

checkRLS();
