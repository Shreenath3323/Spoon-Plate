import React from 'react'


export default function MyCart({cartItems,setCartItems}){

  const totalQuantity =cartItems.reduce((total,item)=>total +item.quantity,0);
  const totalPrice = cartItems.reduce((total,item)=> total+item.price*item.quantity,0);
  const deleteItem = (index)=>{
    alert("Are you sure?");
    const updateCart = cartItems.filter((item,i)=>i!==index);
    setCartItems(updateCart);
  }
  const plusQuantity=(index)=>{
    const updateCart =[...cartItems];
    updateCart[index].quantity+=1;
    setCartItems(updateCart);
  };

  const minusQuantity = (index) => {
    const updateCart = [...cartItems];
    if (updateCart[index].quantity > 1) {
      updateCart[index].quantity -= 1;
      setCartItems(updateCart);
    }
  };


  return (
    <>
      <div className="container py-4">
      <h2 className="text-center mb-4">My Cart</h2>
      {cartItems.length === 0 ? (
        <p className="text-center">Your cart is empty.</p>
      ) : (
          <table className='table border-dark table-hover'>
            <thead>
                <tr>
                    <th>Sr.No.</th> 
                    <th>Image</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
          {cartItems.map((item, index) => (
                <tr key={index}>
                    <td>{index+1}</td> 
                    <td><img src={item.image} style={{width:"50px", height:"50px"}}/></td>
                    <td>{item.name}</td>
                    <td>Rs. {item.price*item.quantity}/-</td>
                    <td className='Quantity'>
                      <button className='btn btn-secondary mx-3' onClick={()=>minusQuantity(index)}>-</button>
                      {item.quantity} 
                      <button onClick={()=>plusQuantity(index)} className='btn btn-secondary mx-3'>+</button>
                    </td>
                    <td><button className='btn btn-danger' onClick={()=>deleteItem(index)}>Remove</button></td>
                </tr>
                ))}
                
            
              
                <tr>
                  <td colSpan="3"></td>
                  
                  <td><strong>Total Rs. {totalPrice}/-</strong></td>
                  <td><strong>Total Quantity: {totalQuantity}</strong></td>
                  <td></td>
                </tr>
            
            </tbody>

        </table>
        
      )}
    </div>
    </>
  )
}


