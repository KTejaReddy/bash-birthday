import React from 'react';

export default function Scene8_Finale({onComplete}) {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-black text-white">
      <h2>Scene8_Finale</h2>
      <button onClick={onComplete} className="mt-4 px-4 py-2 border rounded">Next</button>
    </div>
  );
}
