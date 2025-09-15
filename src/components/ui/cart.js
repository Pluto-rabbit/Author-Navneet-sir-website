import React, { useEffect, useState, useRef } from 'react';

const CartWheelIntersection = () => {
  const [balance, setBalance] = useState(50); // 50% means perfect balance
  const [animating, setAnimating] = useState(true);
  const cartRef = useRef(null);
  const leftWheelRef = useRef(null);
  const rightWheelRef = useRef(null);
  
  // Animation for the wheels
  useEffect(() => {
    const leftWheel = leftWheelRef.current;
    const rightWheel = rightWheelRef.current;
    const cart = cartRef.current;
    
    if (leftWheel && rightWheel && cart && animating) {
      let degree = 0;
      let tiltAmount = 0;
      
      const animate = () => {
        // Rotate wheels
        degree = (degree + 1) % 360;
        leftWheel.style.transform = `rotate(${degree}deg)`;
        rightWheel.style.transform = `rotate(${degree}deg)`;
        
        // Calculate tilt based on balance
        tiltAmount = (balance - 50) / 5; // Convert to degrees (max ±10 degrees)
        cart.style.transform = `rotate(${tiltAmount}deg)`;
        
        if (animating) {
          requestAnimationFrame(animate);
        }
      };
      
      const animationId = requestAnimationFrame(animate);
      
      return () => {
        cancelAnimationFrame(animationId);
      };
    }
  }, [balance, animating]);
  
  // Handle slider change
  const handleBalanceChange = (e) => {
    setBalance(Number(e.target.value));
  };
  
  // Toggle animation
  const toggleAnimation = () => {
    setAnimating(!animating);
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative" id="cart-wheel">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ 
          backgroundImage: "url('/cartimage.jpeg')",
          filter: "brightness(0.7)"
        }}
      />
      {/* Darker Blue Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-blue-900/60"
      />
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
            The Cart Wheel Intersection
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Cart Visualization - LEFT SIDE */}
            <div className="bg-white/95 backdrop-blur-sm p-8 rounded-xl shadow-xl">
              {/* Animated Cart Visualization */}
              <div className="relative h-96 flex items-center justify-center">
                {/* Road/Path */}
                <div className="absolute bottom-0 w-full h-8 bg-blue-300 rounded"></div>
                
                {/* Simplified Cart */}
                <div 
                  ref={cartRef}
                  className="absolute bottom-24 transition-transform duration-700"
                  style={{ transformOrigin: 'center bottom' }}
                >
                  {/* Cart Body */}
                  <div className="relative w-96 h-48">
                    {/* Simple Wooden Platform */}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-72 h-6 bg-blue-900 rounded-sm shadow-md"></div>
                    
                    {/* Axle */}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-3 bg-gray-700 rounded-full"></div>
                    
                    {/* Cart Handles - Two parallel bars */}
                    <div className="absolute bottom-6 left-1/3 transform -translate-x-1/2 w-3 h-36 bg-blue-800" style={{ transform: 'rotate(-6deg)', transformOrigin: 'bottom' }}></div>
                    <div className="absolute bottom-6 right-1/3 transform translate-x-1/2 w-3 h-36 bg-blue-800" style={{ transform: 'rotate(6deg)', transformOrigin: 'bottom' }}></div>
                    
                    {/* Connecting Bar Between Handles */}
                    <div className="absolute bottom-36 left-1/2 transform -translate-x-1/2 w-32 h-3 bg-blue-800 rounded-sm"></div>
                    
                    {/* Balance Center */}
                    <div className="absolute bottom-14 left-1/2 transform -translate-x-1/2">
                      <div className="w-20 h-20 rounded-full bg-blue-100 border-2 border-blue-800 animate-pulse shadow-md flex items-center justify-center">
                        <span className="text-blue-900 font-bold">BRAIN</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Left Wheel - PRO */}
                  <div className="absolute -bottom-8 left-16">
                    <div 
                      className={`relative w-36 h-36 rounded-full ${balance < 30 ? 'border-red-500' : 'border-blue-900'} flex items-center justify-center bg-blue-200 shadow-lg`}
                      style={{ borderWidth: `${balance > 50 ? 2 : 6}px` }}
                      ref={leftWheelRef}
                    >
                      {/* Central Hub */}
                      <div className={`absolute w-20 h-20 rounded-full ${balance < 30 ? 'bg-red-500' : 'bg-blue-800'} shadow-inner flex items-center justify-center`}>
                        <span className="text-white font-bold">PRO</span>
                      </div>
                      
                      {/* Wooden Spokes - Using inline styles for rotations */}
                      <div className="absolute w-full h-2 bg-blue-900"></div>
                      <div className="absolute w-full h-2 bg-blue-900" style={{ transform: 'rotate(30deg)' }}></div>
                      <div className="absolute w-full h-2 bg-blue-900" style={{ transform: 'rotate(60deg)' }}></div>
                      <div className="absolute w-full h-2 bg-blue-900" style={{ transform: 'rotate(90deg)' }}></div>
                      <div className="absolute w-full h-2 bg-blue-900" style={{ transform: 'rotate(120deg)' }}></div>
                      <div className="absolute w-full h-2 bg-blue-900" style={{ transform: 'rotate(150deg)' }}></div>
                    </div>
                    <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-blue-800 text-white px-2 py-1 rounded-full text-xs shadow-sm">
                      {100 - balance}%
                    </div>
                  </div>
                  
                  {/* Right Wheel - PER */}
                  <div className="absolute -bottom-8 right-16">
                    <div 
                      className={`relative w-36 h-36 rounded-full ${balance > 70 ? 'border-red-500' : 'border-blue-900'} flex items-center justify-center bg-blue-200 shadow-lg`}
                      style={{ borderWidth: `${balance < 50 ? 2 : 6}px` }}
                      ref={rightWheelRef}
                    >
                      {/* Central Hub */}
                      <div className={`absolute w-20 h-20 rounded-full ${balance > 70 ? 'bg-red-500' : 'bg-blue-800'} shadow-inner flex items-center justify-center`}>
                        <span className="text-white font-bold">PER</span>
                      </div>
                      
                      {/* Wooden Spokes - Using inline styles for rotations */}
                      <div className="absolute w-full h-2 bg-blue-900"></div>
                      <div className="absolute w-full h-2 bg-blue-900" style={{ transform: 'rotate(30deg)' }}></div>
                      <div className="absolute w-full h-2 bg-blue-900" style={{ transform: 'rotate(60deg)' }}></div>
                      <div className="absolute w-full h-2 bg-blue-900" style={{ transform: 'rotate(90deg)' }}></div>
                      <div className="absolute w-full h-2 bg-blue-900" style={{ transform: 'rotate(120deg)' }}></div>
                      <div className="absolute w-full h-2 bg-blue-900" style={{ transform: 'rotate(150deg)' }}></div>
                    </div>
                    <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-blue-800 text-white px-2 py-1 rounded-full text-xs shadow-sm">
                      {balance}%
                    </div>
                  </div>
                </div>
                
                {/* Destination */}
                <div className="absolute right-10 bottom-6 flex flex-col items-center">
                  <div className="h-16 w-4 bg-green-500 rounded-t-lg mb-1 shadow-lg"></div>
                  <div className="text-xs font-medium text-white bg-green-600 px-2 py-1 rounded-full">Goal</div>
                </div>
              </div>
            </div>
            
            {/* Interactive Controls - RIGHT SIDE */}
            <div className="bg-white/95 backdrop-blur-sm p-8 rounded-xl shadow-xl">
              <h3 className="text-2xl font-bold mb-8 text-blue-900">Find Your Balance</h3>
              
              <div className="mb-8">
                <label className="font-medium text-gray-800 flex items-center justify-between mb-4 text-lg">
                  <span className="font-bold">Professional Focus</span>
                  <span className="font-bold">Personal Focus</span>
                </label>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={balance} 
                  onChange={handleBalanceChange}
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-700"
                />
                <div className="flex justify-between mt-3 text-base font-medium text-gray-800">
                  <span>100% Pro</span>
                  <span>Balance</span>
                  <span>100% Per</span>
                </div>
              </div>
              
              <div className="flex justify-center mb-8">
                <button 
                  onClick={toggleAnimation} 
                  className="px-8 py-3 bg-blue-700 hover:bg-blue-800 text-white rounded-full font-bold text-lg transition-colors duration-300 shadow-md w-full md:w-auto"
                >
                  {animating ? "Pause" : "Animate"}
                </button>
              </div>
              
              {/* Balance Status */}
              <div className="p-6 bg-blue-50 rounded-lg border border-blue-300">
                <div className="text-center text-lg font-medium text-gray-800">
                  {balance === 50 ? (
                    <span className="text-green-700 font-bold">Perfect Balance! Your journey through life is smooth.</span>
                  ) : balance < 30 ? (
                    <span className="text-red-700 font-bold">Too much professional focus might leave other areas of life neglected!</span>
                  ) : balance > 70 ? (
                    <span className="text-red-700 font-bold">Too much personal focus without professional growth might limit your potential!</span>
                  ) : (
                    <span className="text-blue-800 font-bold">Slight imbalance, but still manageable.</span>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          {/* Understanding the Balance Section - MOVED BELOW */}
          <div className="mt-12 bg-white/95 backdrop-blur-sm p-8 rounded-xl shadow-xl">
            <h3 className="text-xl font-bold mb-4 text-blue-900">Understanding the Balance</h3>
            <p className="mb-4 text-gray-800">
              Just as a cart with two wheels requires perfect balance to move forward smoothly, our lives 
              need harmony between professional and personal aspects.
            </p>
            <p className="text-gray-800">
              Adjust the slider above to see how focus in one area affects your overall life balance.
              When both wheels are properly balanced, your journey toward your goals becomes smoother and more fulfilling.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CartWheelIntersection;