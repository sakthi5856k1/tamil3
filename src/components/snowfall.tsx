"use client";

import React from 'react';

const Snowfall = () => {
  // Create an array to map over for snowflakes
  const snowflakes = Array.from({ length: 200 });

  return (
    <div className="snowfall">
      {snowflakes.map((_, index) => (
        <div key={index} className="snowflake"></div>
      ))}
    </div>
  );
};

export default Snowfall;
