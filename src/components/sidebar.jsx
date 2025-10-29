import style from '../css/sidebar.module.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHomeAlt,faListAlt,faFileLines} from "@fortawesome/free-regular-svg-icons";



const SideBar = ({setActivePage}) => {
    return (
       <div className={style.sidebar}>
            <div className={style.sidebarItem} onClick={ () => setActivePage(0)}>
                <FontAwesomeIcon icon={faHomeAlt} style={{fontSize: '20px',margin: '0 10px 0 50px'}}/>
                <p style={{fontSize:'16px'}}>Dashbaord</p>
            </div>
             <div className={style.sidebarItem} onClick={ () => setActivePage(1)}>
                <FontAwesomeIcon icon={faListAlt} style={{fontSize: '20px',margin: '0 10px 0 50px'}}/>
                <p style={{fontSize:'16px'}}>Order List</p>
            </div>
             <div className={style.sidebarItem} onClick={ () => setActivePage(2)}>
                <FontAwesomeIcon icon={faFileLines} style={{fontSize: '20px',margin: '0 10px 0 50px'}}/>
                <p style={{fontSize:'16px'}}>Food Menu</p>
            </div>
            
       </div>
    );
}

export default SideBar;