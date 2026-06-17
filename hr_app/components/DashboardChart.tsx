"use client";
import {BarChart,Bar} from "recharts";

export default function Home() {
const data = [
  {name: '1호기', 총가동시간: 2500, 중단시간: 2400, 가동률: 2500},
  {name: '2호기', 총가동시간: 2000, 중단시간: 1398, 가동률: 2210},
  {name: '3호기', 총가동시간: 2780, 중단시간: 2400, 가동률: 2500}
];

  return (
    <main style = {{padding: '20px', fontFamily: 'sans-serif'}}>
      <div>
        <h2>대시보드 메인 화면</h2>
      </div>
      <div style = {{ width: '100%', height: '100px'}}>
        <h1 style = {{textAlign: 'center'}}>실시간 공정 가동 모니터링</h1>   
      </div>
      <div style = {{ 
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        height: '300px',
        }}>
        <BarChart width={250} height={300} data={data}>
          <Bar dataKey="총가동시간" />
        </BarChart>
      </div>
      <h1 style = {{textAlign: 'center'}}> 안녕하세요, E2E프로젝트 메인 페이지 입니다.</h1>
      <p style = {{textAlign: 'center'}}> 이 프로젝트는 배종현님의 주도 아래 오승헌, 한유진, 박준희 3인이 참여하고 있습니다.</p>

    </main>
  );
}
