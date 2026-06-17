'use client';

import Link from 'next/link';
export default function Header() {
    return (
        <header style={{
            height: '60px',
            backgroundColor: '#1e293b', 
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 24px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            zIndex: 100
        }}>
            <h1 style={{ 
                margin: 0, 
                fontSize: '18px', 
                fontWeight: 'bold',
                letterSpacing: '-0.5px',
                color: '#fff'
            }}><Link href="/">HR 관리 시스템</Link></h1>
            <nav>
                <ul style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    listStyle: 'none', 
                    gap: '8px', // 메뉴 버튼들 사이의 간격
                    margin: 0, 
                    padding: 0
                }}>
                    <li>
                        <Link href="/work" style={{ 
                            color: '#cbd5e1', 
                            textDecoration: 'none',
                            padding: '8px 16px',
                            borderRadius: '6px',
                            fontSize: '15px',
                            fontWeight: '500',
                            display: 'block',
                            transition: 'all 0.2s'
                        }}
                        
                        onMouseEnter={(e) => { //tailwind로 변경 필요
                            e.currentTarget.style.color = '#ffffff';
                            e.currentTarget.style.backgroundColor = '#334155';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = '#cbd5e1';
                            e.currentTarget.style.backgroundColor = 'transparent';
                        }}>
                            인사 관리
                        </Link>
                    </li>
                    <li>
                        <Link href="/dashboard" style={{ 
                            color: '#cbd5e1', 
                            textDecoration: 'none',
                            padding: '8px 16px',
                            borderRadius: '6px',
                            fontSize: '15px',
                            fontWeight: '500',
                            display: 'block',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.color = '#ffffff';
                            e.currentTarget.style.backgroundColor = '#334155';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = '#cbd5e1';
                            e.currentTarget.style.backgroundColor = 'transparent';
                        }}>
                            업무 관리
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}