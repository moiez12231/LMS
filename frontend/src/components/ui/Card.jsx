import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  shadow = true,
  padding = true,
  rounded = true 
}) => {
  const classes = `
    bg-white
    ${shadow ? 'shadow-lg' : ''}
    ${padding ? 'p-8' : ''}
    ${rounded ? 'rounded-2xl' : ''}
    ${className}
  `.trim();

  return <div className={classes}>{children}</div>;
};

export default Card;
