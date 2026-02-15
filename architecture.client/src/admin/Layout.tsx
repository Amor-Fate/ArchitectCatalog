import { useLocation } from 'react-router-dom';
import Navigation from './Navigation';

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    const location = useLocation()
    return (
        <div className='whole-screen'>
            {location.pathname.includes('admin') && !location.pathname.includes('/login') && <Navigation /> }
            <main className='whole-screen'>
                {children}
            </main>
        </div>
    );
}