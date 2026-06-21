import Header from "@/components/Header";
import SideBar from "@/components/SideBar";

// interface 추가
interface DailyReport {
  id: number;
  lineName: string;
  teamLeader: string;
  targetCount: number;
  productionCount: number;
  defectCount: number;
  workContent: string;
  issue: string;
}

interface LineStatus extends DailyReport {
  achievement: number;
  defect: number;
}

const thClass = "border-b border-gray-200 p-3 text-left bg-gray-50";
const tdClass = "border-b border-gray-100 p-3";

export default function DashboardPage() {
  const dailyReports: DailyReport[] = [
    {
      id: 1,
      lineName: "1라인",
      teamLeader: "배종현",
      targetCount: 500,
      productionCount: 470,
      defectCount: 12,
      workContent: "A제품 조립 및 포장 작업",
      issue: "특이사항 없음",
    },
    {
      id: 2,
      lineName: "2라인",
      teamLeader: "장문경",
      targetCount: 450,
      productionCount: 360,
      defectCount: 28,
      workContent: "B제품 가공 작업",
      issue: "오전 설비 정지로 생산량 감소",
    },
  ];

  // 전체 목표 생산량
  const totalTarget = dailyReports.reduce(
    (sum, item) => sum + item.targetCount,
    0
  );

  // 전체 생산량
  const totalProduction = dailyReports.reduce(
    (sum, item) => sum + item.productionCount,
    0
  );
  
  // 전체 불량 개수
  const totalDefect = dailyReports.reduce(
    (sum, item) => sum + item.defectCount,
    0
  );

  // 전체 작업 실적률
  const achievementRate = Math.round((totalProduction / totalTarget) * 100);

  // 전체 불량률
  const defectRate = ((totalDefect / totalProduction) * 100).toFixed(1);

  const lineStatus: LineStatus[] = dailyReports.map((item) => {
    const achievement = Math.round(
      (item.productionCount / item.targetCount) * 100
    ); 

    const defect = ((item.defectCount / item.productionCount) * 100).toFixed(1);

    return {
      ...item,
      achievement,
      defect: Number(defect),
    };
  });

  const needCheckLines = lineStatus.filter(
    (item) => item.achievement < 80 || item.defect >= 5
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <div className="flex flex-1">
        <SideBar />

        <main className="flex-1 p-8 bg-slate-50">
          <h1 className="text-2xl font-bold">일일 업무 현황 대시보드</h1>

          <p className="text-gray-500">
            전일 팀장 입력 데이터를 기준으로 오늘의 작업 방향을 확인합니다.
          </p>

          <div className="grid grid-cols-4 gap-4 mt-6 mb-6">
            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <p className="text-sm text-gray-500">전일 목표 생산량</p>
              <h2 className="text-2xl font-bold mt-1">{totalTarget}개</h2>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <p className="text-sm text-gray-500">전일 누적 생산량</p>
              <h2 className="text-2xl font-bold mt-1">{totalProduction}개</h2>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <p className="text-sm text-gray-500">작업 실적률</p>
              <h2 className="text-2xl font-bold mt-1">{achievementRate}%</h2>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <p className="text-sm text-gray-500">불량률</p>
              <h2
                className={`text-2xl font-bold mt-1 ${
                  Number(defectRate) >= 5 ? "text-red-600" : ""
                }`}
              >
                {defectRate}%
              </h2>
              <span className="text-sm text-gray-500">불량 {totalDefect}개</span>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5 mb-5 shadow-sm">
            <h2 className="text-xl font-bold mb-4">라인별 생산 현황</h2>

            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className={thClass}>라인</th>
                  <th className={thClass}>팀장</th>
                  <th className={thClass}>목표량</th>
                  <th className={thClass}>생산량</th>
                  <th className={thClass}>실적률</th>
                  <th className={thClass}>불량률</th>
                </tr>
              </thead>

              <tbody>
                {lineStatus.map((item) => (
                  <tr key={item.id}>
                    <td className={tdClass}>{item.lineName}</td>
                    <td className={tdClass}>{item.teamLeader}</td>
                    <td className={tdClass}>{item.targetCount}개</td>
                    <td className={tdClass}>{item.productionCount}개</td>
                    <td className={tdClass}>{item.achievement}%</td>
                    <td className={tdClass}>{item.defect}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5 mb-5 shadow-sm">
            <h2 className="text-xl font-bold mb-4">확인 필요한 라인</h2>

            {needCheckLines.length === 0 ? (
              <p>모든 라인이 정상 범위입니다.</p>
            ) : (
              <div className="flex gap-4">
                {needCheckLines.map((item) => (
                  <div
                    key={item.id}
                    className="w-56 rounded-xl p-4 bg-red-50 border-l-4 border-red-400"
                  >
                    <h3 className="font-bold">{item.lineName}</h3>
                    <p>담당 팀장: {item.teamLeader}</p>
                    <p>실적률: {item.achievement}%</p>
                    <p>불량률: {item.defect}%</p>

                    {item.achievement < 80 ? (
                      <p className="text-amber-700 font-bold">생산 지연 확인 필요</p>
                    ) : null}

                    {item.defect >= 5 ? (
                      <p className="text-red-600 font-bold">품질 점검 필요</p>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5 mb-5 shadow-sm">
            <h2 className="text-xl font-bold mb-4">팀장 업무 보고</h2>

            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className={thClass}>라인</th>
                  <th className={thClass}>팀장</th>
                  <th className={thClass}>작업 내용</th>
                  <th className={thClass}>특이사항</th>
                </tr>
              </thead>

              <tbody>
                {dailyReports.map((report) => (
                  <tr key={report.id}>
                    <td className={tdClass}>{report.lineName}</td>
                    <td className={tdClass}>{report.teamLeader}</td>
                    <td className={tdClass}>{report.workContent}</td>
                    <td className={tdClass}>{report.issue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}