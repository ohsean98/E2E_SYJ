"use client";

// function OrganizationChart() {
//   return (
//     <>
//     <div>
//       <button className='button-style'>1</button>
//     </div>
//     <div>
//       <button className='button-style'>1-1</button>
//       <button className='button-style'>1-2</button>
//     </div>
//     <div>
//       <button className='button-style'>1-1-1</button>
//       <button className='button-style'>1-1-2</button>
//       <button className='button-style'>1-1-3</button>
//     </div>
//     </>
    
//   );
// }

// export default OrganizationChart;



import { useState } from 'react';

type TreeNode = {
  id: string;
  name: string;
  children?: TreeNode[];
};

const fileTreeData: TreeNode = {
  id: '1',
  name: 'CEO',
  children: [
    {
      id: '1-1',
      name: '마케팅 사업 본부'
    },
    {
      id: '1-2',
      name: 'IT 사업 본부',
      children: [
        { id: '1-2-1',
          name: '플랫폼 사업 부'},
        { id: '1-2-2',
          name: '디자인 기획 부',
          children: [
            { id: '1-2-2-1',
              name: '앱 디자인 팀'},
            { id: '1-2-2-2',
              name: '웹 디자인 팀'},
            { id: '1-2-2-3',
              name: 'UX/UI 디자인 팀'},
          ]
        },
        { id: '1-2-3',
          name: '무슨부'}
      ],
    },
  ],
};

const OrganizationChart = () => {
  const [foldedNodes, setFoldedNodes] = useState<Set<string>>(new Set());

  const toggleFold = (nodeId: string) => {
    setFoldedNodes(prev => { //prev는 이전 foldedNodes의 상태를 나타냄
      const next = new Set(prev);
      next.has(nodeId) ? next.delete(nodeId) : next.add(nodeId);
      return next;
    });
  };

//여기까지 공부더필요...

  const alertFilePath = (path: string[]) => {
    alert(`File path: ${path.join('>')}`);
  };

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
              : () => alertFilePath(nodePath)//추후에 직원 목록 페이지로 연결
          }
          style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
        >
          <span style={{ backgroundColor: 'lightgray', padding: '10px 20px', cursor: 'pointer' }}>
            {node.name}
          </span>
        </div>

        {isFolder && !isFolded && (
          <div style={{ display: 'flex',paddingLeft: '20px' }}>
            {node.children?.map(child => recursiveRender(child, nodePath))}
          </div>
        )}
      </div>
    );
  };

  return <div>{recursiveRender(fileTreeData, [])}</div>;
};

export default OrganizationChart;


