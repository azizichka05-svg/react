import { Button, Typography } from 'antd'
import React, { Component } from 'react'

class ClassComponent extends Component {
  constructor() {
    super()

    this.state = {
      count: 0,
      inputValue: "",
    }
    // this.PlusOne = this.PlusOne.bind(this)
  }
//   PlusOne = () => {
//     this.setState({...this.state, count: this.state.count + 1})
    
//   }

PlusOne = () => {
    const newState = {...this.state}
    newState.count += 1
    this.setState(newState  )
}
MinusOne = () => {
    const newState = {...this.state}
    newState.count -= 1
    this.setState(newState  )
}

  render() {
    return (
      <>
        <h1>Hello</h1>
        <Typography.Title level={5}>
          Count: {this.state.count}
        </Typography.Title>
        <Button type="primary" onClick={this.PlusOne}>plus</Button>
        <Button type="primary" onClick={this.MinusOne}>minus</Button>
      </>
    )
  }
}
export default ClassComponent

