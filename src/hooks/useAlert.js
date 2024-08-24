import React, {useState} from 'react'


// Step by step to create a custom hook 
const useAlert = () => {

    const [alert, setAlert] = useState({show: false, text: "", type: ""})

    const showAlert = ({text, type="danger"}) => {
        setAlert({show: true, text, type})
    }

    const hideAlert = () => {
        setAlert({show: false, text:'', type:'danger'})
    }

    // Hooks return any jsx they return object/array to which you can pass these values

  return {alert, showAlert, hideAlert}
}

// now make changes in contact.jsx to use these changes and a new component called Alert

export default useAlert