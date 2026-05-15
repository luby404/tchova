import { Outlet } from 'react-router-dom'
import HeaderApp from '../components/HederApp'
import BottomNavBar from "../components/BottomNavBar"

export default function Dashboard() {
    return (
        <div className="max_width">
            <div className="dashboard max_width">
                <HeaderApp button={false} menu={true}/>
                <div className="content_app_dh column">
                    <Outlet />
                </div>
                <BottomNavBar />
            </div>
        </div>
    )
}