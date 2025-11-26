import React, { Component } from 'react';

// Step 1: Define an interface for the component's state
interface CounterState {
  count: number;
}

// Step 2: Since there are no props, we define Props as {}
interface CounterProps {}

// Step 3: Extend Component with Props and State
class Counter extends Component<CounterProps, CounterState> {
  // Step 4: Initialize state
  state: CounterState = {
    count: 0
  };

  // Step 5: Increment method with explicit void return type
  increment = (): void => {
    // Always use the functional form of setState for safety
    this.setState((prevState) => ({ count: prevState.count + 1 }));
  };

  // Step 6: Render method
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
