const fs = require('fs');
const content = `GEMINI_API_KEY=AIzaSyDKRbA1D_6Gi1-5mwdRsbrEkiDS7wkiZMw
SUPABASE_URL=https://fioasbcytvwjhpadhffx.supabase.co
SUPABASE_ANON_KEY=sb_publishable_6B9Na5uOQPAUz7H7cGS3Xg_MmwPvbOp
`;
fs.writeFileSync('.env', content, 'utf8');
console.log(".env repaired.");
