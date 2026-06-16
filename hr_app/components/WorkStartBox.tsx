'use client';

import { useState} from 'react';

export default function WorkStartBox() {
    const user = { name: '오승헌', 사번: '01234'};
    const [isWorking, setIsWorking] = useState(false);
    const [startTime, setStartTime] = useState<string | null>(null);
    const handleWorkToggle = () => {
        if(!isWorking) {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2,'0');
            const minutes = String(now.getMinutes()).padStart(2,'0');
            const formattedTime = `${hours}:${minutes}`;

            setIsWorking(true);
            setStartTime(formattedTime);
        } else {
            if (confirm('업무를 종료하시겠습니까?')) {
                setIsWorking(false);
                setStartTime(null);
            }

        }
    };
    return (
        <div style={{
        backgroundColor: '#f8f9fa',
        border: '1px solid #e0ecef',
        borderRadius: '12px',
        width: '150px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        
        }}>
        <div>
            <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color:'#212529'}}>
            오늘 업무 시작
            </h3>
            <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#868e96'}}>
                {isWorking ? '근무 중입니다.':'출근 시간을 기록해 주세요.'}
            </p>
            </div>
            <button
            onClick={handleWorkToggle}
            style={{
                width: '100%',
                padding: '16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: isWorking ? '#e6fcf5':'#2286be6',
                color: isWorking ? '#0ca678': '#000000',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px'
            }}
            >
                <span> {isWorking ?' 업무 종료하기':'업무 시작하기'}</span>
                {isWorking && startTime &&(
                    <span style={{ fontSize: '12px',fontWeight:'normal',color:'#0ca678'}}>
                        금일 업무 시간: {startTime}
                    </span>

                )}

            </button>

        </div>
            
    )
}