import { use, useState } from 'react';
import style from '../css/foodmenu.module.css';

const AddFoodMenu = ({handlePopup,addFoodItem}) => {

    const [image, setImage] = useState(null);
    const [name,setName] = useState("")
    const [price,setPrice] = useState("")



    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file); // create preview URL
            setImage(imageUrl);
        }
    };

    const handleSubmit = (e) => {
        addFoodItem( prev =>
          
           [  ...prev,
            { "id": "",
            "name": name,
            "price": price}

           ]
        )

        handlePopup(false)
    }

    return (
       <div className={style.addFoodMenuOverlay}>
            <div className={style.addFoodMenu}>
                 <h3>ເພີ່ມອາຫານໃໝ່</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>
            <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
            />

            {image && (
                <img
                    src={image}
                    alt="Preview"
                    style={{ width: '100%', borderRadius: '5px', border: '1px solid #ccc' }}
                />
            )}
        </div>
                    <input
                            type="text"
                            placeholder="ຊື່ອາຫານ"
                            value={name}
                            onChange={ (e) => {
                                setName(e.target.value)
                            } }
                           
                        />
                        <input
                            type="number"
                            placeholder="ລາຄາ"
                            value={price}
                            onChange={ (e) => {
                                setPrice(e.target.value)
                            } }
                           
                        />
                       
                        <div className={style.addBtn}>
                            <button style={{ backgroundColor: '#2ecc71'}} onClick={handleSubmit}>ເພີ່ມ</button>
                            <button  style={{ backgroundColor: '#e74c3c' }} onClick={ () => handlePopup (prev => !prev)}>ຍົກເລີກ</button>
                    </div>
             </div>
        </div>
    )
}

export default AddFoodMenu;