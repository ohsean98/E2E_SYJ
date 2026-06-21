"use client";

import React from 'react';
import { useState } from 'react';
import EmployeeListSide from './EmployeeListSide';
//interface로 변경 필요
type TreeNode = {
  id: string;
  name: string;
  people: number;
  children?: TreeNode[];
};
// 현재는 DB에 무리가 갈 수 있는 구조.
const fileTreeData: TreeNode = {
  id: '1',
  name: 'CEO',
  people: 1,
  children: [
    {
      id: '1-1',
      name: '마케팅 사업 본부',
      people: 105,
      children: [
        { id: '1-1-1',
          name: '브랜드 마케팅 부',
          people: 35,
          children: [
            { id: '1-1-1-1',
              name: '브랜드 전략 팀',
              people: 10},
            { id: '1-1-1-2',
              name: '브랜드 운영 팀',
              people: 25}
          ]
        },
        { id: '1-1-2',
          name: '콘텐츠 마케팅 부',
          people: 40,
          children: [
            { id: '1-1-2-1',
              name: '콘텐츠 기획 팀',
              people: 15},
            { id: '1-1-2-2',
              name: '콘텐츠 운영 팀',
              people: 25}
          ]
        }
      ]
    },
    {
      id: '1-2',
      name: 'IT 사업 본부',
      people: 97,
      children: [
        { id: '1-2-1',
          name: '플랫폼 사업 부',
          people: 29},
        { id: '1-2-2',
          name: '디자인 기획 부',
          people: 38,
          children: [
            { id: '1-2-2-1',
              name: '앱 디자인 팀',
              people: 13},
            { id: '1-2-2-2',
              name: '웹 디자인 팀',
              people: 13},
            { id: '1-2-2-3',
              name: 'UX/UI 디자인 팀',
              people: 12},
          ]
        },
        { id: '1-2-3',
          name: '무슨부',
          people: 30}
      ],
    },
  ],
};

const OrganizationChart = () => {//Set,string> -> 인터페이스로 변경 인터페이스 안쓰면 set삭제
  const [foldedNodes, setFoldedNodes] = useState<Set<string>>(new Set(['1','1-1','1-1-1','1-1-2','1-2','1-2-2',]));//조직도를 위함, 초기상태는 접힌상태
  const [isOpen, setIsOpen] = useState(false);//직원목록창을 위함

  const toggleFold = (nodeId: string) => {
    setFoldedNodes(prev => {
      const next = new Set(prev);
      next.has(nodeId) ? next.delete(nodeId) : next.add(nodeId);
      return next;
    });
  };

//여기까지 공부더필요...
  
  const recursiveRender = (node: TreeNode, currentPath: string[] = []) => {
    const isFolder = node.children && node.children.length > 0;
    const isFolded = foldedNodes.has(node.id);
    const nodePath = [...currentPath, node.name];

    return (
      <div>
        <div
          onClick={
            isFolder
              ? () => toggleFold(node.id)
              : () => setIsOpen(prev => !prev)
          }
          style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
        >
          <span style={{border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '20px',
                backgroundColor: '#f9f9f9', 
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                display: 'flex',
                justifyContent:'space-between',
                alignItems: 'center',
                cursor: 'pointer'
                }}>
            {node.name} <br />{node.people}명
          </span>
        </div>

        
        {isFolder && !isFolded && (//isFolder는 큰 의미가 없음
          <div style={{ display: 'flex',paddingLeft: '20px' }}>
            {node.children?.map(child => ( //key넣는 위치 ai참조함.. 
              <div key={child.id}> 
                {recursiveRender(child, nodePath)}
                </div>
              ))}
          </div>
        )}
      </div>
    );
  };

  return (
  <div>
    {recursiveRender(fileTreeData, [])}

    <div
      style={{
        position: 'fixed',
        top: 0,
        right: '0px',
        height: '100vh',
        width: '250px',
        transform: isOpen
          ? 'translateX(0)'
          : 'translateX(100%)',
        transition: 'transform 0.3s ease',
        zIndex:9999
      }}
    >
      <EmployeeListSide />
    </div>
  </div>
  );
};

export default OrganizationChart;

//next로 최적화. 지금은 react 방식임. 


