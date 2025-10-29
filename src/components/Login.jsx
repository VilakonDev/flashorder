import { useState } from 'react';
import style from '../css/login.module.css';

const Login = () => {

    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const SubmitLogin = () => {
        
    }

    return (
        <div className={style.container}>
           <div className={style.content}>
                <h1>ເຂົ້າສູ່ລະບົບ</h1>
                <div className={style.inputBox}>
                    <p>Email</p>
                    <input type="text" placeholder='ອີເມວ'
                    
                    onChange={ (e) => {
                        setEmail(e.target.value)
                    }}
                    /> 
                </div>
                 <div className={style.inputBox}>
                    <p>Password</p>
                     <input type="password" name="" id="" placeholder='ລະຫັດຜ່ານ' 
                     onChange={(e) => {
                       setPassword( e.target.value)
                     }
                     
                    }
                     />
                </div>
               <button onClick={SubmitLogin}>
                ເຂົ້າສູ່ລະບົບ
               </button>
           </div>
        </div>
    );
}

export default Login;