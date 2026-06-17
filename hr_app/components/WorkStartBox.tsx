'use client';

import { useState, useEffect} from 'react';

export default function WorkStartBox() {
    const [isWorking, setIsWorking] = useState(false);
    const [startDateTime, setStartDateTime] = useState<Date | null>(null);
    const [elapsedTime, setElapsedTime] = useState(string)('');

    useEffect(() => {
        let timer: NodeJS.Timeout;

        if (isWorking && startDateTime) {
            const calculateTime = () => {
                const now = new Date();
                const diff = now.getTime() - startDateTime.getTime();

                const hours = Math.floor(diff/(1000 * 60 * 60));
                const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000*60));

                setElapsedTime(`${hours}:${minutes}`);
            };

            calculateTime();
            timer = setInterval(calculateTime, 60000);
        }

        return () => clearInterval(timer);
    }, [isWorking, startDateTime, setElapsedTime]);
    const handleWorkToggle = () => {
        if(!isWorking) {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2,'0');
            const minutes = String(now.getMinutes()).padStart(2,'0');
            const formattedTime = `${hours}:${minutes}`;

            setIsWorking(true);
            setStartDateTime(new Date());
        } else {
            if (confirm('업무를 종료하시겠습니까?')) {
                setIsWorking(false);
                setStartDateTime(null);
                setElapsedTime('');
            }

        }
    };
    return (
        <div style={{
        backgroundColor: '#f8f9fa',
        border: '1px solid #e0ecef',
        borderRadius: '20px',
        width: '150px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        
        }}>
        <div>
            <h3 style={{ textAlign:'center',margin: 0, fontSize: '18px', fontWeight: 'bold', color:'#212529'}}>
            오늘 업무 시작
            </h3>
            <p style={{ textAlign: 'center',margin: '4px 0 0 0', fontSize: '13px', color: '#868e96', whiteSpace: 'pre-line'}}>
                {isWorking 
                ?`근무 중입니다.\n금일 업무 시간: ${elapsedTime}`
                :'업무 시작을 눌러주세요. '}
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
            </button>

        </div>
            
    )
}