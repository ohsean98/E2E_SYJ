"use client";
import Image from "next/image";
import {BarChart,Bar} from "recharts";

export default function Home() {
const data = [
  {name: 'Page A', uv: 3000, pv: 2400, amt: 2500}];

  return (
    <main style = {{padding: '20px', fontFamily: 'sans-serif'}}>
      <div style = {{ width: '100%', height: '300px'}}>
        <h1 style = {{textAlign: 'center'}}>실시간 공정 가동 모니터링</h1>   
      </div>
      <div style = {{width: '100%', height: '300px'}}>
        <BarChart width={500} height={300} data={data}>
          <Bar dataKey="uv" />
        </BarChart>
      </div>
      <h1 style = {{textAlign: 'center'}}> 안녕하세요, E2E프로젝트 메인 페이지 입니다.</h1>
      <p style = {{textAlign: 'center'}}> 이 프로젝트는 배종현님의 주도 아래 오승헌, 한유진, 박준희 3인이 참여하고 있습니다.</p>

    </main>
  );
}
