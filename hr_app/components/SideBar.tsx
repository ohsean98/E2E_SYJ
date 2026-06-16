

import WorkStartBox from '@/components/WorkStartBox';

import Link from "next/link";
export default function SideBar() {
    return (
        <div style={{ width: '200px', backgroundColor: '#f0f0f0', padding: '20px'}}> 
            <div style={{}}>
            <WorkStartBox/>
            </div>
            <h1>사이드 메뉴</h1>
            <ul>
                <li><Link href="/">대시보드</Link></li>
                <li><Link href="#">메뉴1</Link></li>
                <li><Link href="#">메뉴2</Link></li>
                <li><Link href="#">메뉴3</Link></li>
                <li><Link href="#">메뉴4</Link></li>
            </ul>
        </div>
    );
}