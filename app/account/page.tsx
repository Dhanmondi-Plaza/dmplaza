import type {Metadata} from 'next';
import Account from '../../features/customer-account';

export const metadata:Metadata={title:'Your Account | DM Plaza',description:'Save the DM Plaza brands you want to follow.'};
export const dynamic='force-dynamic';

export default function Page(){if(process.env.VERCEL_ENV==='preview') return <main className="account-page"><h1>Your account</h1><p>Account sign-in is disabled in this preview.</p><a href="/">Return to DM Plaza</a></main>;return <Account url={process.env.SUPABASE_URL||''} keyValue={process.env.SUPABASE_PUBLISHABLE_KEY||''}/>}
