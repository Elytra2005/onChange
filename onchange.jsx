// feature like twitter where you cant type longer than 30 characters

import React, {useState} from 'react'

export default function Button() {

    const [text, textChange] = useState("");

    const hanldeChange = (e) => {
        textChange(e.target.value);
    }

    return (
        <div>
            <input type="text" placeholder='enter text' onChange={hanldeChange} />
            <p>Post: {text.length < 30 ? text : "Text too long!"}</p>
        </div>
    );
}

