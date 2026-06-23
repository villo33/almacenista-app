import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabaseUrl = "postgresql://postgres.osjtjttbflfinexxsqjb:Angel1326%23ovidio@aws-1-us-east-2.pooler.supabase.com:6543/postgres";
const supabaseKey = "mysql://root:VXBvmtjiULslKnvBxlbAXSoIVvtfLsps@maglev.proxy.rlwy.net:29582/railway";

const supabase = createClient(supabaseUrl, supabaseKey);