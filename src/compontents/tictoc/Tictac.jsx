import React, { useState, useRef } from 'react'
import './tictac.css'
import xImage from '../../assets/x.png'
import oImage from '../../assets/o.png'

function Tictac() {

    const [data, setdata] = useState(Array(9).fill(''));
    const [count, setcount] = useState(0)
    const [lock, setlock] = useState(false)
    let titleref = useRef(null);
    
    const newdata = [...data]
    const toggle = (e, num) => {
        //عشان يشوف التعدبل على بيانات الجديدة 

        if (lock || data[num] !== '') {
            return;
        }
        if (count % 2 === 0) {
            e.target.innerHTML = `<img src="${xImage}" />`
            newdata[num] = 'x'
            setcount(count + 1)
        }
        else {
            e.target.innerHTML = `<img src="${oImage}" />`
            newdata[num] = 'o'
            setcount(count + 1)
        }
        setdata(newdata)
        check(newdata)
    }


    const check = (data) => {
        if (data[0] == data[1] && data[1] == data[2] && data[2] != '') {
            win(data[0])

        } else if (data[3] == data[4] && data[4] == data[5] && data[5] != '') {
            win(data[3])
        }
        else if (data[6] == data[7] && data[7] == data[8] && data[8] != '') {
            win(data[6])
        }
        else if (data[0] == data[3] && data[3] == data[6] && data[6] != '') {
            win(data[0])
        }
        else if (data[1] == data[4] && data[4] == data[7] && data[7] != '') {
            win(data[1])
        }
        else if (data[2] == data[5] && data[5] == data[8] && data[8] != '') {
            win(data[2])
        }
        else if (data[0] == data[4] && data[4] == data[8] && data[8] != '') {
            win(data[0])
        }
        else if (data[2] == data[4] && data[4] == data[6] && data[6] != '') {
            win(data[2])
        }
    }
    const win = (winner) => {
        //هيك لما يتساو 3 عقبال بعض اول جنب بعض بوقف الضغط
        setlock(true)
        if (winner == 'x') {
            titleref.current.innerHTML = `Congratulation :<img src="${xImage}"/>  won `
        } else {
            titleref.current.innerHTML = `Congratulation :<img src="${oImage}"/>  won `
        }
    }
    const reset=()=>{
       
        setdata(Array(9).fill(''))
         setlock(false)
         setcount(0)
         titleref.current.innerHTML='Tic Tac Game IN <span>React</span>'
         const boxes=document.getElementsByClassName('boxes');
         Array.from(boxes).forEach(e=>{
            e.innerHTML=''
            
         });
    }

    return (

        <div className="container">

            <h1 className='title' ref={titleref}>Tic Tac Game IN <span>React</span></h1>

            <div className="rows">
                
                    {data.map((e,index)=>{
                        return(
                        <div 
                        key={index}
                        className='boxes' 
                        onClick={(e) =>  toggle(e, index) }
                        >

                        </div>
                    )})}
                    
            </div>
            <button className='reset' onClick={reset}>Reset</button>
        </div>

    )
}

export default Tictac