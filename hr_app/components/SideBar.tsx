'use client'
//컴포넌트 교체 식으로 변경할 것 (사이드바 토글로 바꾸거나 탭에 따라 메뉴 변경)
import Link from "next/link";
export default function SideBar() {
    return (
        <div style={{ 
            width: '240px', 
            backgroundColor: '#f8fafc', 
            borderRight: '1px solid #e2e8f0',
            padding: '24px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            minHeight: 'calc(100vh - 60px)'
        }}>
            <h2 style={{ 
                fontSize: '12px', 
                fontWeight: 'bold', 
                color: '#94a3b8', 
                margin: '0 0 8px 12px',
                letterSpacing: '0.5px'
            }}>
                인사 서비스 메뉴
            </h2>
            <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '8px' // 메뉴들 사이의 간격
            }}>
                <li>
                    <Link href="/" style={{ //link 대신 컴포넌트 호출 식으로 변경. 렌더와 재사용성 살리기 위함. (React 활용)
                        display: 'block',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        color: '#64748b',
                        fontSize: '14px',
                        fontWeight: '500',
                        textDecoration: 'none',
                        transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#f1f5f9';
                        e.currentTarget.style.color = '#1e293b';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#64748b';
                    }}>
                        대시보드 메인
                    </Link>
                </li>
                <li>
                    <Link href="/work" style={{
                        display: 'block',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        color: '#64748b',
                        fontSize: '14px',
                        fontWeight: '500',
                        textDecoration: 'none',
                        transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#f1f5f9';
                        e.currentTarget.style.color = '#1e293b';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#64748b';
                    }}>
                        사원 목록 관리
                    </Link>
                </li>
                <li>
                    <Link href="#" style={{
                        display: 'block',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        color: '#64748b',
                        fontSize: '14px',
                        fontWeight: '500',
                        textDecoration: 'none',
                        transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#f1f5f9';
                        e.currentTarget.style.color = '#1e293b';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#64748b';
                    }}>
                        조직도 조회
                    </Link>
                </li>
                <li>
                    <Link href="/" style={{
                        display: 'block',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        color: '#64748b',
                        fontSize: '14px',
                        fontWeight: '500',
                        textDecoration: 'none',
                        transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#f1f5f9';
                        e.currentTarget.style.color = '#1e293b';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#64748b';
                    }}>
                        ⏱ 근태/출퇴근 관리
                    </Link>
                </li>
            </ul>
        </div>
    );
}