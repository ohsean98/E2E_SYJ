import Link from 'next/link';
export default function Header() {
    return (
        <header>
            <h1  style={{ backgroundColor: 'lightgreen', color: 'gray', padding: '10px 20px'}}><Link href="/">HR 관리 시스템</Link></h1>
            <nav>
                <ul style={{ display: 'flex', justifyContent: 'center', listStyle: 'none', gap: '20px', margin: 0, padding: 0}}>
                    <li><Link href="/work">인사 관리</Link></li>
                    <li><Link href="/dashboard">업무 관리</Link></li>
                </ul>
                

            </nav>
        </header>
    );
}