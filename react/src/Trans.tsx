import { useState } from 'react';
import './Trans.css';
import { Link } from 'react-router-dom';

function Trans() {
  const [amount, setAmount] = useState<number | null>(null);
  const [sender_id, setSender_id] = useState<number | null>(null);
  const [reciver_id, setReciver_id] = useState<number | null>(null);
  const [pin, setPin] = useState< number | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [userIds,setUserIds]=useState<number[]>([]);
  async function addTransaction() {
    setMessage(null);
    if (amount === null || amount <= 0 || sender_id === null || reciver_id === null || pin === null) {
      setMessage({ type: 'error', text: 'Invalid Data' });
      return;
    }

    const trans = {
      amount,
      sender: { 
        id: Number(sender_id) ,
        pin: Number(pin)
       },
       reciver:{
id:Number(reciver_id)
       }
    };

    
    try {
      const response = await fetch(`https://digitalwallet-1-fqty.onrender.com/trans/${sender_id}/${reciver_id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(trans),
      
      });

      if (!response.ok) {
        throw new Error(`Transaction failed (${response.status}).`);
      }else{
        setMessage({ type: 'success', text: 'Transaction Successful' });
      }

      
    } catch (requestError) {
      setMessage({
        type: 'error',
        text: requestError instanceof Error ? requestError.message : 'Transaction failed. Please try again.',
      });
    } 

   
  }
 async function showUser() {
  const response= await fetch('https://digitalwallet-1-fqty.onrender.com/allId',{
        'method':'GET',
        'headers':{
            'Content-Type':'application/json'
        },
    })

 const data= await response.json();
setUserIds(data);
if(userIds.length>0){
  setMessage({ type: 'error', text: 'No users found.' });
}
  }
  return (
    <main className="trans-page">
      <section className="trans-card">
        <p className="trans-eyebrow">DIGITAL WALLET</p>
        <h2>Transfer Money</h2>
        <p className="trans-description">Move funds securely between wallet users.</p>

        <div className="trans-fields">
          <label htmlFor="sender-id">Sender ID</label>
          <input
            id="sender-id"
            type="number"
            placeholder="Enter sender ID"
            onChange={(e) => setSender_id(Number(e.target.value))}
          />

          <label htmlFor="receiver-id">Receiver ID</label>
          <input
            id="receiver-id"
            type="number"
            placeholder="Enter receiver ID"
            onChange={(e) => setReciver_id(Number(e.target.value))}
          />

          <label htmlFor="transfer-amount">Amount</label>
          <input
            id="transfer-amount"
            type="number"
            placeholder="Enter Amount"
            onChange={(e) => setAmount(Number(e.target.value))}
          />

          <label htmlFor="transfer-pin">PIN</label>
          <input
            id="transfer-pin"
            type="number"
            placeholder="Enter Your Pin"
            onChange={(e) => setPin(Number(e.target.value))}
          />

          <button className="trans-submit" type="button" onClick={addTransaction}>
            Transfer
          </button>
          <Link className="nav-link" to='/'>Dashboard</Link>
          <button className="show-user-button" onClick={showUser}>ShowUserIds</button>

          {userIds.length > 0 && (
            <div className="trans-user-box">
              <h3>User IDs:</h3>
              <ul className="trans-user-list">
                {userIds.map((id) => (
                  <li key={id}>{id}</li>
                ))}
              </ul>
            </div>
          )}
          {message && (
            <p className={`trans-alert trans-alert-${message.type}`} role={message.type === 'error' ? 'alert' : 'status'}>
              {message.text}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export default Trans;
