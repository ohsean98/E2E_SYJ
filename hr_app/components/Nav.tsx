'use client'

export default function Nav({setActiveTab,}: {setActiveTab: (tab: string) => void}) {
  return (
    <div className="mb-8">

      <h1 className="mb-6 text-3xl font-semibold text-slate-800">
        인사 관리
      </h1>

      <nav className="flex items-center gap-8 border-b border-slate-200">

        <button
          onClick={() => setActiveTab('employeeList')}

          className="
            cursor-pointer

            pb-3

            text-base

            font-medium

            text-slate-500

            transition-colors

            duration-200

            hover:text-slate-900
          "
        >
          직원 목록
        </button>

        <button
          onClick={() =>
            setActiveTab('organizationChart')
          }

          className="
            cursor-pointer

            pb-3

            text-base

            font-medium

            text-slate-500

            transition-colors

            duration-200

            hover:text-slate-900
          "
        >
          조직도
        </button>

      </nav>

    </div>
  )
}