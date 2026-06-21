"use client";
import { BarChart, Bar } from "recharts";

export default function Home() {
  const data = [
    { name: '1호기', 총가동시간: 2500, 중단시간: 2400, 가동률: 2500 },
    { name: '2호기', 총가동시간: 2000, 중단시간: 1398, 가동률: 2210 },
    { name: '3호기', 총가동시간: 2780, 중단시간: 2400, 가동률: 2500 }
  ];

  return (

    <main className="w-300 min-w-300 mx-auto p-6 font-sans flex flex-col gap-8 bg-slate-50">
      

      <div className="text-left">
        <h2 className="text-sm font-semibold text-slate-400 tracking-wide uppercase">
          대시보드 메인 화면
        </h2>
      </div>

      <div className="w-full text-center">
        <h1 className="text-3xl font-bold text-slate-800">
          실시간 공정 가동 모니터링
        </h1>   
      </div>


      <div className="w-full flex justify-center items-center min-h-80 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
        <BarChart width={250} height={300} data={data}>
          <Bar dataKey="총가동시간" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </div>


      <div className="w-full text-center flex flex-col gap-3 mt-4 break-keep">
        <h1 className="text-xl font-medium text-slate-700 leading-relaxed">
          안녕하세요, E2E프로젝트 메인 페이지 입니다.
        </h1>
        <p className="text-base text-slate-500 leading-relaxed max-w-200 mx-auto">
          이 프로젝트는 배종현님의 주도 아래 오승헌, 한유진, 박준희 3인이 참여하고 있습니다.
        </p>
      </div>

    </main>
  );
}