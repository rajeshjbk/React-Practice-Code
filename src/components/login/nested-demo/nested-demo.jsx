import { useEffect, useState } from "react"
import moment from "moment";

export function NestedDemo() {
    const [data] = useState([
      { Category: "Electronics", Products: ["Televisions", "Mobiles"] },
    { Category: "Footwear", Products: ["Casuals", "Sneakers", "Boots"] }
      
    ]);
    
    const [mfd, setMfd] = useState(Date());

    useEffect(() => {
        
    }, [])
    
    return (
        <div className="container-fluid">
            <h2>Nested List</h2>
            <ol>
                {
                    data.map(item =>
                        <li key={item}>
                            {item.Category}
                            <ul>
                                {
                                    item.Products.map(product =>
                                        <li key={product}>{ product}</li>
                                    )
                                }
                            </ul>
                        </li>
                    )
                }
            </ol>
            <select >
                {
                    data.map(item =>
                        <optgroup key={item.Category} label={item.Category}>
                            {
                                item.Products.map(product=> <option key={product} label={product}></option>)
                            }
                        </optgroup>
                    )
                }
            </select>
            <br />
            <p>Manufactured : {moment(mfd).format('dddd DD MMMM, yy')}</p>
        </div>
    )
}