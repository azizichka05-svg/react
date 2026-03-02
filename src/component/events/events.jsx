import { Button, Flex, Input, Typography } from 'antd'
import React, { useState } from 'react'

function Events() {

  const [count, setCount] = useState(0)
  const [del, setDel] = useState("")

  function One() {
    console.log(123)
  }

  function Plus() {
    setCount(count + 1)
  }

  function Minus() {
    setCount(count - 1)
  }

function InputHand(e) {
  setDel(e.target.value);
  
}

function Reset() {
  console.log(del);
  setDel ("")
  
}

  return (
    <>
      <h1>Hello</h1>
      <Typography.Title level={5}>Hello</Typography.Title>
      <Button type="primary" onClick={One}>click</Button>
      <h1>San: {count}</h1>
     <Button type="primary" onClick={Plus}>+</Button>
      <Button type="primary" onClick={Minus}>-</Button> 
      <br/>
    <br/>


     <Flex gap={20} style={{maxWidth:300}}>
     <Input value={del} placeholder='text' onChange={InputHand}></Input>       
     <Button type='primary' onClick={Reset}>Sumbit</Button>
     </Flex>
      
    </>
  )
}
export default Events


