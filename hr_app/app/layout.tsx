// src/app/layout.tsx
import Header from "@/components/Header";
import SideBar from "@/components/SideBar";
import "./globals.css"; // 테일윈드 설정 파일

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {/* 🏗️ 전역 고정 레이아웃 시스템 통합 */}
        <div className="flex flex-col min-h-screen bg-slate-50 w-full overflow-x-hidden">
          {/* 💳 1층 공용 헤더 */}
          <Header />
          
          {/* 2층 공용 본문 그리드 */}
          <div className="flex w-full flex-1">
            {/* 🧭 공용 사이드바 (미디어 옵션 자동 내장) */}
            <div className="hidden md:block">
              <SideBar />
            </div>
            
            {/* 📊 동적으로 바뀔 페이지 알맹이들이 들어가는 구역 */}
            <main className="flex-1 w-full p-8 flex flex-col gap-6 min-w-0">
              {children} 
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}