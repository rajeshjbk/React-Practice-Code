import { useState } from "react"

export function TwoWayDataBinding() {
    
    const [name, setName] = useState("TV");
    const [nameError, setNameError] = useState('');

    function handleChange(e) {

        setName(e.target.value);
    }

    function handleBlur(e) {
        
        if (e.target.value.length === 0) {
            setNameError('Name Required');
        } else {
            setNameError('');
            setName(e.target.value.toUpperCase());
        }
    }

    function handleFocus() {
        setNameError('Name in Block Letters')
    }
    return (
        <div className="container-fluid">
            <dl>
                <dt>Product Name</dt>
                <dd><input type="text" value={name} onFocus={handleFocus} onBlur={handleBlur} onChange={handleChange} /></dd>
                <dd className="text-danger">{ nameError}</dd>
            </dl>
            <h3>Details</h3>
            <dl>
                <dt>Name</dt>
                <dd>{name}</dd>
            </dl>
        </div>
    )
}