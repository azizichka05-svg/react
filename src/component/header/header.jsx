import { Flex } from 'antd'
import React from 'react'
import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <>
    <Flex justify='space-around'>
        <a href='#'>logo</a>
    <Flex gap={30}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/aziza">icons</NavLink>
    </Flex>
    </Flex>
    
    </>
  )
}

export default Header