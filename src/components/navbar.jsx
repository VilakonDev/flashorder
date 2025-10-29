import style from '../css/navbar.module.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faBell ,faMessage} from "@fortawesome/free-regular-svg-icons";

const Navbar = () => {
    return (
        <div className={style.navbar}>
            <div className={style.title}>
                <p style={{fontSize : '22px',textAlign: 'center'}}>Flash Order</p>
                <p style={{fontSize: '13px'}}>Modern Admin Dashboard</p>
            </div>
            <div className={style.navbarContent}>
                <input type="text" className={style.searchBox} placeholder='Search'/>
                <div className={style.navbarItem}>
                    <div className={` ${style.item} ${style.notification}`}>
                       <FontAwesomeIcon icon={faBell} className={style.navbarIcon}/>
                       <p>10</p>
                    </div>
                     <div className={` ${style.item} ${style.message}`}>
                         <FontAwesomeIcon icon={faMessage} className={style.navbarIcon}/>
                       <p>10</p>
                    </div>
                    <div className={style.userProfile}>
                        <p>Welcome, Vilakone</p>
                        <div className={style.profile}>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Navbar;