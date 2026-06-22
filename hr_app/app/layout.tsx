// src/app/layout.tsx
import Header from "@/components/Header";
import SideBar from "@/components/SideBar";
import "./globals.css"; 

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {/* <div className="flex flex-col min-h-screen bg-slate-50 w-full overflow-x-hidden"> */}
         
          {/* <Header /> */}
          
          {/* <div className="flex w-full flex-1"> */}
            {/* <div className="hidden md:block"> */}
              {/* <SideBar /> */}
            {/* </div> */}
            
            <main className="flex-1 w-full p-8 flex flex-col gap-6 min-w-0">
              {children} 
            </main>
          {/* </div> */}
        {/* </div> */}
      </body>
    </html>
  );
}