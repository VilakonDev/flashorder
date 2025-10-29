import { useState } from 'react';
import FoodMenuCard from '../components/foodMenuCard';
import style from '../css/foodmenu.module.css';
import AddFoodMenu from '../components/addFoodMenu';

const FoodMenu = () => {

    const [foodMenu,setFoodMenu] = useState([])

    const [handlePopup,setHandlePopup] = useState(false)

    return (
        <div className={style.content}>
            <div className={style.addMenuBtnBar}>
                <h2>ລາຍການອາຫານ</h2>
                <button onClick={ () => setHandlePopup(true)}>ເພີ່ມລາຍການໃຫມ່</button>
            </div>
            <div className={style.foodList}>
                {foodMenu.map((item,index) => (
                     <FoodMenuCard foodData={foodMenu[index]}/>
                ))}
            </div>
            { handlePopup && (
                <AddFoodMenu handlePopup={setHandlePopup} addFoodItem={setFoodMenu}/>
            )}
        </div>
    );
}

export default FoodMenu;