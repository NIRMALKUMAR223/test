import axios from 'axios';
import React, { useState } from 'react'

function ProductList() {

    const [formdata, setFormData] = useState(
        {
            name: '',
            price: "",
            description: "",
            imageUrl: ""
        }
    )

    function handleChange(e) {
        setFormData((prev) => {
            return  {...prev, [e.target.name]: [e.target.value ]}
        })
    }

    console.log(formdata);


     async function handleSubmit(){
        let datas = new FormData()
        await axios.post()
    }


    return (
        <div>

            <h1>Add Products</h1>
            <form className='box'>
                <div className='forminput'>
                    <label >Name :  </label>
                    <input type="text" placeholder='enter your name '
                        onChange={(e) => { handleChange(e) }} value={formdata.name} />
                </div>
                <div className='forminput'>
                    <label >Price :  </label>
                    <input type="number" placeholder='enter your name '
                        onChange={(e) => { handleChange(e) }} value={formdata.price} />
                </div>
                <div className='forminput'>
                    <label >Description :  </label>
                    <input type="text" placeholder='enter your name '
                        onChange={(e) => { handleChange(e) }} value={formdata.description} />
                </div>
                <div className='forminput'>
                    <label >ImageUri :  </label>
                    <input type="text" placeholder='enter your name '
                        onChange={(e) => { handleChange(e) }} value={formdata.imageUrl} />
                </div>
                <button onSubmit={handleSubmit}>Submit</button>
            </form>

        </div>
    )
}

export default ProductList
