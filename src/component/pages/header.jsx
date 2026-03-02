import { Button, Input, Flex } from 'antd'
import React, { useState } from 'react'

function Header() {

  const [del, setDel] = useState("")
  const [result, setResult] = useState("")
  const Hello = () => {
    setDel(result)
    setResult("")
  }

  return (
    <>
      <Flex gap={20} style={{ margin: 50 }}>
        <Input
        type="text"
          placeholder='text'
          style={{width: 300}}
          value={result}
          onChange={(e) => setResult(e.target.value)}
        />
        <Button type="primary" onClick={Hello}>
          Submit
        </Button>
        <p>{del}</p>
      </Flex>
    </>
  )

}

export default Header
