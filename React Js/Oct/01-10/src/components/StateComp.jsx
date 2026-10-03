import React, { Component } from 'react'

export default class StateComp extends Component {
  constructor() {
    super();
    this.state = { age: 20 };
    // Bind this
    this.handleIncrement = this.handleIncrement.bind(this);
    this.handleDec = this.handleDec.bind(this);

    this.handleIncrement5 = this.handleIncrement5.bind(this);
    this.handleReset = this.handleReset.bind(this);
  }

  handleIncrement() {
    console.log('Incrementing by 1..');
    this.setState({ age: this.state.age + 1 })
  }
  handleDec() {
    if (this.state.age > 0) {
      console.log('Decrementing by 1..');
      this.setState({ age: this.state.age - 1 })
    }
  }

  handleIncrement5() {
    console.log('Incrementing by 5..');
    this.setState({ age: this.state.age + 5 })
  }

  handleReset() {
    if (this.state.age > 0) {
      this.setState({ age: 0 });
      console.log('Reset button click');
    }
  }


  render() {
    return (
      <>
        <nav className='bg-warning  p-2'> <h4>Counter using class based component</h4></nav>

        <div className='card col-2 m-auto mt-5 text-center'>
          <div className="card-header">
            <h3>Counter</h3>
          </div>
          <div>
            <button className='m-2 btn btn-success' onClick={this.handleIncrement}>+1</button>
            <button className='m-2 btn btn-warning' onClick={this.handleDec}>-1</button>
          </div>

          <br />
          <div>
            <button className='m-2 btn btn-primary' onClick={this.handleIncrement5}>+5</button>
            <button className='m-2 btn btn-danger' onClick={this.handleReset}>Reset</button>
          </div>

          <br />
          <div className="card-footer">
            <p>The Count is : <span>{this.state.age}</span></p>
          </div>
        </div>
      </>
    )
  }
}

