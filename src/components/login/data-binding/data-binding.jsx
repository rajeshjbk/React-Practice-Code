import { useEffect, useState } from "react";
export function DataBinding() {
    const [productName, setProductName] = useState('');
    const [bgStyle, setBgStyle] = useState('');
    
    useEffect(() => {
        setProductName("Samsung TV");
        setBgStyle("bg-warning")
    }, []);
    
    return (
        <div>
            <h2 className={`text-center text-danger ${bgStyle}`}>Data Binding</h2>
            <dl>
                <dt>Name</dt>
                <dd>{ productName }</dd>
             </dl>
        </div>
    )
}



