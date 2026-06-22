"use client";

import { useState } from "react";
import EmployeeListSide from "./EmployeeListSide";

interface TreeNode {
  id: string;
  name: string;
  people: number;
  children?: TreeNode[];
}

const fileTreeData: TreeNode = {
  id: "1",
  name: "CEO",
  people: 1,
  children: [
    {
      id: "1-1",
      name: "마케팅 사업 본부",
      people: 105,
      children: [
        {
          id: "1-1-1",
          name: "브랜드 마케팅 부",
          people: 35,
          children: [
            {
              id: "1-1-1-1",
              name: "브랜드 전략 팀",
              people: 10,
            },
            {
              id: "1-1-1-2",
              name: "브랜드 운영 팀",
              people: 25,
            },
          ],
        },
        {
          id: "1-1-2",
          name: "콘텐츠 마케팅 부",
          people: 40,
          children: [
            {
              id: "1-1-2-1",
              name: "콘텐츠 기획 팀",
              people: 15,
            },
            {
              id: "1-1-2-2",
              name: "콘텐츠 운영 팀",
              people: 25,
            },
          ],
        },
      ],
    },
    {
      id: "1-2",
      name: "IT 사업 본부",
      people: 97,
      children: [
        {
          id: "1-2-1",
          name: "플랫폼 사업 부",
          people: 29,
        },
        {
          id: "1-2-2",
          name: "디자인 기획 부",
          people: 38,
          children: [
            {
              id: "1-2-2-1",
              name: "앱 디자인 팀",
              people: 13,
            },
            {
              id: "1-2-2-2",
              name: "웹 디자인 팀",
              people: 13,
            },
            {
              id: "1-2-2-3",
              name: "UX/UI 디자인 팀",
              people: 12,
            },
          ],
        },
        {
          id: "1-2-3",
          name: "무슨부",
          people: 30,
        },
      ],
    },
  ],
};

export default function OrganizationChart({
  setActiveTab,
}: {
  setActiveTab: (tab: string) => void;
}) {
  const [foldedNodes, setFoldedNodes] = useState<Set<string>>(
    new Set(["1", "1-1", "1-1-1", "1-1-2", "1-2", "1-2-2"])
  );

  const [isOpen, setIsOpen] = useState(false);

  const toggleFold = (nodeId: string) => {
    setFoldedNodes((prev) => {
      const next = new Set(prev);

      next.has(nodeId)
        ? next.delete(nodeId)
        : next.add(nodeId);

      return next;
    });
  };

  const recursiveRender = (
    node: TreeNode,
    currentPath: string[] = []
  ) => {
    const isFolder =
      node.children &&
      node.children.length > 0;

    const isFolded =
      foldedNodes.has(node.id);

    const nodePath = [
      ...currentPath,
      node.name,
    ];

    return (
      <div className="flex flex-col items-center">

        <div
          onClick={
            isFolder
              ? () => toggleFold(node.id)
              : () =>
                  setIsOpen(
                    (prev) => !prev
                  )
          }

          className="cursor-pointer"
        >

          <div
            className="
              min-w-[180px]

              rounded-2xl

              border

              border-slate-200

              bg-white

              px-6

              py-4

              text-center

              shadow-sm

              hover:shadow-lg

              hover:-translate-y-1

              hover:border-blue-400

              transition-all

              duration-300
            "
          >
            <div className="font-semibold text-slate-800">
              {node.name}
            </div>
            <div className="mt-2 text-sm text-slate-500">
              {node.people}명
            </div>
          </div>
        </div>

        {isFolder &&
          !isFolded && (

            <div className="flex gap-8 pt-8">

              {node.children?.map(
                (child) => (

                  <div
                    key={child.id}
                  >
                    
                    {recursiveRender(
                      child,
                      nodePath
                    )}
                  </div>
                )
              )}
            </div>
          )}
      </div>
    );
  };

  return (

    <div className="flex-1 p-8 overflow-auto">
      <div className="mt-10 flex justify-center">

        {recursiveRender(
          fileTreeData,
          []
        )}

      </div>

      <div
        className={`
          fixed top-0 right-0 h-screen w-[250px]
          transition-transform duration-300 ease-in-out
          z-[9999]
          ${
            isOpen
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >

        <EmployeeListSide />

      </div>

    </div>
  );
}