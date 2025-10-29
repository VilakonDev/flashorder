import style from '../css/dashboard.module.css';

const Dashbaord = () => {
    return (
        <div className={style.content}>
            <h2>Dashboard</h2>
            <p>Hi Vilakone. Welcome back to FlashOrderx</p>
            <div className={style.card}>
                <div className={style.cardItem}>
                    <div className={style.icon}>
                        <img src="" alt="" />
                        
                    </div>
                    <div className={style.title}>
                        <p style={{fontSize: '22px',fontWeight: 'bold'}}>75</p>
                        <p>Total Orders</p>
                    </div>
                </div>
                 <div className={style.cardItem}>
                    <div className={style.icon}>
                        <img src="" alt="" />
                        
                    </div>
                    <div className={style.title}>
                        <p style={{fontSize: '22px',fontWeight: 'bold'}}>75</p>
                        <p>Total Deliverd</p>
                    </div>
                </div>
                 <div className={style.cardItem}>
                    <div className={style.icon}>
                        <img src="" alt="" />
                        
                    </div>
                    <div className={style.title}>
                        <p style={{fontSize: '22px',fontWeight: 'bold'}}>75</p>
                        <p>Total Revenue</p>
                    </div>
                </div>
                 
            </div>
        </div>
    );
}

export default Dashbaord;