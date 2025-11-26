import React from 'react';

// Props interface
interface GreetingProps {
  name: string;
}

// Functional component with TypeScript
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
