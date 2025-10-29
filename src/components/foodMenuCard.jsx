import style from '../css/foodmenu.module.css';


const FoodMenuCard = ({foodData}) => {
    return (
        <div className={style.foodCard}>
                    <div className={style.image} style={{backgroundImage: `url(${foodData.image})`}}>

                    </div>
                    <div className={style.info}>
                        <div>
                            <p style={{fontSize: '20px'}}>{foodData.name}</p>
                            <p>{foodData.price.toLocaleString('de-DE')} ກີບ</p>
                        </div>
                        <div className={style.operator}>
                            <button style={{backgroundColor : '#FC4148',marginRight: '10px'}}>ແກ້ໄຂ</button>
                            <button style={{backgroundColor: "#3498db"}}>ລົບ</button>
                            
                        </div>
                    </div>
                </div>
    );
}

export default FoodMenuCard;