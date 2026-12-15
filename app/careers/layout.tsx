import '../../features/careers.css';
import '../../features/careers-directory.css';
import '../../features/careers-job.css';
export const metadata={title:'Careers | DM Plaza',description:'Explore opportunities at Dhanmondi Plaza in Jamaica, Queens.'};
export default function Layout({children}:{children:React.ReactNode}){return <div className="careers-shell"><main className="jobs-content">{children}</main><footer className="jobs-footer"><span>DM PLAZA · Jamaica, Queens</span><a href="/privacy">Privacy & cookies</a><a href="/careers/privacy">Applicant privacy notice</a><a href="/careers/admin">Hiring team sign-in</a></footer></div>}
