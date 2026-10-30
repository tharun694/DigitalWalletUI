import { useState } from 'react';
import './User.css';
import { Link } from 'react-router-dom';


function User (){
const [name,setName]=useState('')
const [DepositAmount,setDepositAmount]=useState<number | null>()
const [pin,setPin]=useState<number | null>()
const [message,setMessage]=useState('')


async function addUser(){
  if(name.trim()===''||  DepositAmount===null|| pin===null){
    setMessage("Invalid Data");
    return;
  }
    const user={
        name,
        DepositAmount,
        pin
    }
     const response= await fetch('https://digitalwallet-1-fqty.onrender.com/adduser',{
        'method':'POST',
        'headers':{
            'Content-Type':'application/json'
        },
        'body':JSON.stringify(user)
    })
    if(response.ok){
        setMessage("user created successfully")
    }
}

return(
    
    <main className="user-page">
      <section className="user-card">
        <p className="user-eyebrow">DIGITAL WALLET</p>
        <h2>User Information</h2>
        <p className="user-description">Enter your details to create a wallet user.</p>
        <div className="user-fields">
          <label htmlFor="user-name">Name</label>
          <input
            id="user-name"
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <label htmlFor="deposit-amount">Deposit Amount</label>
          <input
            id="deposit-amount"
            type="number"
            placeholder="Enter Deposit Amount"
            value={DepositAmount ?? ''}
            onChange={(e) => setDepositAmount(Number(e.target.value))}
          />
          <label htmlFor="user-pin">PIN</label>
          <input
            id="user-pin"
            type="password"
            placeholder="Enter PIN"
            value={pin ?? ''}
            onChange={(e) => setPin(Number(e.target.value))}
          />
          <button className="user-submit" onClick={addUser}>
            Add User
          </button>

          {message && <p className="user-alert" role="status">{message}</p>}
          <Link className="nav-link" to='/'>Dashboard</Link>
    </div>
      </section>
    </main>
    
)
}
export default User;