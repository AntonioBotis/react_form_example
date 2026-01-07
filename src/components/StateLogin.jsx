import {useState} from "react";
import Input from "./Input.jsx";
import {isEmail,isNotEmpty,hasMinLength} from "./utils/validation.js";

export default function StateLogin() {
    const [enteredEmail, setEnteredEmail] = useState('');
    const [enteredPassword, setEnteredPassword] = useState('');
    const [enteredValues, setEnteredValues] = useState({
        email:'',
        password:'',
    });

    const [didEdit, setDidEdit] = useState({
        email:false,
        password:false,
    })


    const{value:emailValue,handleInputChange:handleEmailChange,handleInputBlur:handleEmailBlur,hasError:emailHasError}
        = didEdit.email &&  !isEmail(enteredValues.email) && !isNotEmpty(enteredValues.email);

    const{value:passwordValue,handleInputChange:handlePasswordChange,handleInputBlur:handlePasswordBlur,hasError:passwordHasError}
        = useInput('',(value)=>hasMinLength(value,6));



    function handleSubmit(event)
    {
        event.preventDefault();
        if(emailHasError || passwordHasError){
            return ;
        }
        console.log(emailValue,passwordValue);

    }

    function handleInputChange(identifier,value)
    {
        setEnteredValues(prevValues=>({
            ...prevValues,
            [identifier]:value
        }));

        setDidEdit(prevEdit=>({
            ...prevEdit,
            [identifier]:false,
        }));
    }


    function handleEmailChange(event)
    {
        setEnteredEmail(event.target.value);
    }

    function handlePasswordChange(event)
    {
        setEnteredPassword(event.target.value);
    }
    function handleInputBlur(identifier)
    {
        setDidEdit(prevEdit=>({
            ...prevEdit,
            [identifier]:true
        }))
    }
    return (
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>

            <div className="control-row">
                <Input label="Email" id="email" type="email" name="email"
                       onBlur={handleEmailBlur}
                       onChange={handleEmailChange}
                error={emailHasError && 'Please enter valid email address'} />

                <Input label="Password" id="password" type="password" name="password"
                       onBlur={handlePasswordBlur}
                       onChange={handlePasswordChange}
                error={passwordHasError && 'Please enter valid password'} />
            </div>






            <p className="form-actions">
                <button className="button button-flat">Reset</button>
                <button type="button" className="button" >Login</button>
            </p>
        </form>
    );
}