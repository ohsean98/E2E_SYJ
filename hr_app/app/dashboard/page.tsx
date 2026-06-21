import Header from "@/components/Header";
import SideBar from "@/components/SideBar";

export default function DashboardPage() {
  const dailyReports = [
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
   }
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

  const lineStatus = dailyReports.map((item) => {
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
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />

      <div style={{ display: "flex", flex: 1 }}>
        <SideBar />

        <main style={{ flex: 1, padding: "30px", backgroundColor: "#f8fafc" }}>
          <h1>일일 업무 현황 대시보드</h1>

          <p style={{ color: "#666" }}>
            전일 팀장 입력 데이터를 기준으로 오늘의 작업 방향을 확인합니다.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "16px",
              marginTop: "24px",
              marginBottom: "24px",
            }}
          >
            {/* interface 사용하여 toLocaleString 제거하는 쪽으로 */}
            <div style={cardStyle}> 
              <p>전일 목표 생산량</p>
              <h2>{totalTarget.toLocaleString()}개</h2> 
            </div>

            <div style={cardStyle}>
              <p>전일 누적 생산량</p>
              <h2>{totalProduction.toLocaleString()}개</h2>
            </div>

            <div style={cardStyle}>
              <p>작업 실적률</p>
              <h2>{achievementRate}%</h2>
            </div>

            <div style={cardStyle}>
              <p>불량률</p>
              <h2 style={{ color: "red" }}>{defectRate}%</h2>
              <span>불량 {totalDefect}개</span>
            </div>
          </div>

          <div style={sectionStyle}>
            <h2>라인별 생산 현황</h2>
            
            {/* th바꾸기-문제는 없으나 tailwind css방식으로 바꿀 것 */}
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>라인</th>
                  <th style={thStyle}>팀장</th>
                  <th style={thStyle}>목표량</th>
                  <th style={thStyle}>생산량</th>
                  <th style={thStyle}>실적률</th>
                  <th style={thStyle}>불량률</th>
                </tr>
              </thead>

              <tbody>
                {lineStatus.map((item) => (
                  <tr key={item.id}>
                    <td style={tdStyle}>{item.lineName}</td>
                    <td style={tdStyle}>{item.teamLeader}</td>
                    <td style={tdStyle}>{item.targetCount}개</td>
                    <td style={tdStyle}>{item.productionCount}개</td>
                    <td style={tdStyle}>{item.achievement}%</td>
                    <td style={tdStyle}>{item.defect}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={sectionStyle}>
            <h2>확인 필요한 라인</h2>

            {needCheckLines.length === 0 ? (
              <p>모든 라인이 정상 범위입니다.</p>
            ) : (
              <div style={{ display: "flex", gap: "16px" }}>
                {needCheckLines.map((item) => (
                  <div key={item.id} style={checkCardStyle}>
                    <h3>{item.lineName}</h3>
                    <p>담당 팀장: {item.teamLeader}</p>
                    <p>실적률: {item.achievement}%</p>
                    <p>불량률: {item.defect}%</p>

                    {/* 삼항연산자로 바꾸면 더 좋음-바꿀것 */}
                    {item.achievement < 80 && (
                      <p style={{ color: "#b45309", fontWeight: "bold" }}>
                        생산 지연 확인 필요
                      </p>
                    )}

                    {item.defect >= 5 && (
                      <p style={{ color: "#dc2626", fontWeight: "bold" }}>
                        품질 점검 필요
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={sectionStyle}>
            <h2>팀장 업무 보고</h2>

            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>라인</th>
                  <th style={thStyle}>팀장</th>
                  <th style={thStyle}>작업 내용</th>
                  <th style={thStyle}>특이사항</th>
                </tr>
              </thead>

              <tbody>
                {dailyReports.map((report) => (
                  <tr key={report.id}>
                    <td style={tdStyle}>{report.lineName}</td>
                    <td style={tdStyle}>{report.teamLeader}</td>
                    <td style={tdStyle}>{report.workContent}</td>
                    <td style={tdStyle}>{report.issue}</td>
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
// tailwind 방식으로 쪼끔 바꿀 것
const cardStyle = {
  backgroundColor: "white",
  border: "1px solid #ddd",
  borderRadius: "12px",
  padding: "20px",
};

const sectionStyle = {
  backgroundColor: "white",
  border: "1px solid #ddd",
  borderRadius: "12px",
  padding: "20px",
  marginBottom: "20px",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse" as const,
};

const thStyle = {
  borderBottom: "1px solid #ddd",
  padding: "12px",
  textAlign: "left" as const,
  backgroundColor: "#f9fafb",
};

const tdStyle = {
  borderBottom: "1px solid #eee",
  padding: "12px",
};

const checkCardStyle = {
  width: "220px",
  border: "1px solid #ddd",
  borderRadius: "12px",
  padding: "16px",
  backgroundColor: "#f9fafb",
}