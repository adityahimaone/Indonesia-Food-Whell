import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, RotateCcw, Utensils } from "lucide-react";

interface FoodItem {
  id: number;
  name: string;
  color: string;
}

const initialFoods: FoodItem[] = [
  { id: 1, name: "Ayam Geprek", color: "#FF6B6B" },
  { id: 2, name: "Ketoprak", color: "#4ECDC4" },
  { id: 3, name: "Rendang", color: "#45B7D1" },
  { id: 4, name: "Gado-Gado", color: "#96CEB4" },
  { id: 5, name: "Sate Ayam", color: "#FFEAA7" },
  { id: 6, name: "Nasi Gudeg", color: "#DDA0DD" },
  { id: 7, name: "Bakso", color: "#98D8C8" },
  { id: 8, name: "Mie Ayam", color: "#F7DC6F" },
  { id: 9, name: "Pecel Lele", color: "#BB8FCE" },
  { id: 10, name: "Bebek", color: "#85C1E9" },
  { id: 11, name: "Vietnam Roll", color: "#F7DC6F" },
  { id: 12, name: "Salad", color: "#F8BBD9" },
  { id: 13, name: "Ayam Bakar", color: "#F7DC6F" },
  { id: 14, name: "Ayam Goreng", color: "#96CEB4" },
  { id: 15, name: "Sate Taichan", color: "#FF6B6B" },
  { id: 16, name: "Ikan", color: "#B8E6B8" },
];

const colorOptions = [
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#96CEB4",
  "#FFEAA7",
  "#DDA0DD",
  "#98D8C8",
  "#F7DC6F",
  "#BB8FCE",
  "#85C1E9",
  "#F8BBD9",
  "#B8E6B8",
];

function App() {
  const [foods, setFoods] = useState<FoodItem[]>(initialFoods);
  const [newFood, setNewFood] = useState("");
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<FoodItem | null>(null);
  const [rotation, setRotation] = useState(0);
  const [showWinner, setShowWinner] = useState(false);

  const addFood = () => {
    if (newFood.trim()) {
      const randomColor =
        colorOptions[Math.floor(Math.random() * colorOptions.length)];
      const newId = Math.max(...foods.map((f) => f.id), 0) + 1;
      setFoods([
        ...foods,
        { id: newId, name: newFood.trim(), color: randomColor },
      ]);
      setNewFood("");
    }
  };

  const removeFood = (id: number) => {
    setFoods(foods.filter((f) => f.id !== id));
  };

  const spinWheel = () => {
    if (isSpinning || foods.length === 0) return;

    setIsSpinning(true);
    setWinner(null);
    setShowWinner(false);

    // Calculate random rotation (multiple full rotations + random angle)
    const spins = 5 + Math.random() * 5; // 5-10 full rotations
    const finalAngle = Math.random() * 360;
    const totalRotation = rotation + spins * 360 + finalAngle;

    setRotation(totalRotation);

    // Calculate winner based on final angle
    setTimeout(() => {
      // The pointer is at the top, pointing down into the wheel
      // Segments are drawn starting from -90 degrees (top) going clockwise
      // We need to find which segment the top pointer is pointing to after rotation
      const segmentAngle = 360 / foods.length;

      // Get the final angle after all rotations
      const finalAngleNormalized = totalRotation % 360;

      // Since the wheel rotates and the pointer stays fixed at top,
      // we need to find which segment is now at the top position
      // The segments are numbered 0,1,2... starting from top going clockwise

      // Calculate how much the wheel has rotated from its original position
      // and find which segment is now at the pointer (top) position
      const rotationFromStart = (360 - finalAngleNormalized) % 360;
      const winnerIndex =
        Math.floor(rotationFromStart / segmentAngle) % foods.length;

      const selectedFood = foods[winnerIndex];

      setWinner(selectedFood);
      setIsSpinning(false);
      setShowWinner(true);
    }, 4000);
  };

  const resetWheel = () => {
    setRotation(0);
    setWinner(null);
    setShowWinner(false);
  };

  const segmentAngle = foods.length > 0 ? 360 / foods.length : 0;

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-orange-400 via-red-500 to-pink-500">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Utensils className="text-4xl text-white" />
            <h1 className="text-4xl font-bold text-white md:text-5xl">
              Dari pada bingung makan apa
            </h1>
            <Utensils className="text-4xl text-white" />
          </div>
          <p className="text-lg text-white/90">Selamat makan!</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Food Management */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 shadow-xl bg-white/95 backdrop-blur-sm rounded-2xl"
          >
            <h2 className="flex items-center gap-2 mb-4 text-2xl font-bold text-gray-800">
              <Plus className="text-green-500" />
              Manage Foods
            </h2>

            <div className="mb-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newFood}
                  onChange={(e) => setNewFood(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addFood()}
                  placeholder="Add new Indonesian food..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={addFood}
                  className="px-4 py-2 text-white transition-colors bg-green-500 rounded-lg hover:bg-green-600"
                >
                  <Plus size={20} />
                </motion.button>
              </div>
            </div>

            <div className="space-y-2 overflow-y-auto max-h-80">
              {foods.map((food) => (
                <motion.div
                  key={food.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex items-center justify-between p-3 border rounded-lg"
                  style={{
                    backgroundColor: `${food.color}20`,
                    borderColor: food.color,
                  }}
                >
                  <span className="font-medium text-gray-800">{food.name}</span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => removeFood(food.id)}
                    className="text-red-500 transition-colors hover:text-red-700"
                  >
                    <Trash2 size={16} />
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Spinning Wheel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center"
          >
            <div className="relative">
              {/* Wheel Container */}
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                {/* Pointer */}
                <div className="absolute top-0 z-10 transform -translate-x-1/2 left-1/2">
                  <motion.div
                    animate={{ rotate: [0, -5, 5, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                      ease: "easeInOut",
                    }}
                    className="relative"
                  >
                    <svg
                      width="40"
                      height="60"
                      viewBox="0 0 40 60"
                      className="drop-shadow-lg"
                    >
                      <path
                        d="M20 50 L5 15 L20 25 L35 15 Z"
                        fill="#fbbf24"
                        stroke="#f59e0b"
                        strokeWidth="2"
                      />
                    </svg>
                  </motion.div>
                </div>

                {/* Wheel */}
                <motion.div
                  animate={{ rotate: rotation }}
                  transition={{
                    duration: isSpinning ? 4 : 0,
                    ease: isSpinning ? [0.23, 1, 0.32, 1] : "linear",
                  }}
                  className="relative w-full h-full border-8 border-yellow-400 rounded-full shadow-2xl"
                >
                  <svg className="w-full h-full" viewBox="0 0 200 200">
                    {foods.map((food, index) => {
                      const startAngle =
                        (index * segmentAngle - 90) * (Math.PI / 180);
                      const endAngle =
                        ((index + 1) * segmentAngle - 90) * (Math.PI / 180);

                      const x1 = 100 + 90 * Math.cos(startAngle);
                      const y1 = 100 + 90 * Math.sin(startAngle);
                      const x2 = 100 + 90 * Math.cos(endAngle);
                      const y2 = 100 + 90 * Math.sin(endAngle);

                      const largeArcFlag = segmentAngle > 180 ? 1 : 0;

                      const pathData = [
                        `M 100 100`,
                        `L ${x1} ${y1}`,
                        `A 90 90 0 ${largeArcFlag} 1 ${x2} ${y2}`,
                        "Z",
                      ].join(" ");

                      // Calculate text position
                      const textAngle =
                        startAngle + (endAngle - startAngle) / 2;
                      const textRadius = 60;
                      const textX = 100 + textRadius * Math.cos(textAngle);
                      const textY = 100 + textRadius * Math.sin(textAngle);

                      return (
                        <g key={food.id}>
                          <path
                            d={pathData}
                            fill={food.color}
                            stroke="#fff"
                            strokeWidth="2"
                          />
                          <text
                            x={textX}
                            y={textY}
                            fill="white"
                            fontSize="9"
                            fontWeight="bold"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            transform={`rotate(${
                              (textAngle * 180) / Math.PI
                            }, ${textX}, ${textY})`}
                            style={{
                              textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
                            }}
                          >
                            {food.name}
                          </text>
                        </g>
                      );
                    })}

                    {/* Center circle */}
                    <circle
                      cx="100"
                      cy="100"
                      r="20"
                      fill="white"
                      stroke="#fbbf24"
                      strokeWidth="4"
                    />
                  </svg>
                </motion.div>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={spinWheel}
                disabled={isSpinning || foods.length === 0}
                className={`px-8 py-3 rounded-full font-bold text-white text-lg shadow-lg transition-all ${
                  isSpinning || foods.length === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                }`}
              >
                {isSpinning ? "Spinning..." : "Spin the Wheel!"}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={resetWheel}
                className="px-6 py-3 text-white transition-colors bg-gray-500 rounded-full hover:bg-gray-600"
              >
                <RotateCcw size={20} />
              </motion.button>
            </div>
          </motion.div>

          {/* Winner Display */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="p-6 shadow-xl bg-white/95 backdrop-blur-sm rounded-2xl"
          >
            <h2 className="mb-4 text-2xl font-bold text-gray-800">Result</h2>

            <AnimatePresence>
              {showWinner && winner && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", damping: 10, stiffness: 100 }}
                  className="text-center"
                >
                  <motion.div
                    animate={{ rotate: [0, -5, 5, 0] }}
                    transition={{ repeat: 3, duration: 0.5 }}
                    className="p-6 mb-4 shadow-lg rounded-xl"
                    style={{ backgroundColor: winner.color }}
                  >
                    <h3 className="mb-2 text-3xl font-bold text-white">
                      🎉 Winner! 🎉
                    </h3>
                    <p
                      className="text-2xl font-semibold text-white"
                      style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.5)" }}
                    >
                      {winner.name}
                    </p>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-lg text-gray-600"
                  >
                    Time to enjoy some delicious {winner.name}! 🍽️
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>

            {!showWinner && (
              <div className="text-center text-gray-500">
                <p className="text-lg">
                  Spin the wheel to see what delicious Indonesian food you'll
                  have!
                </p>
                <div className="mt-4 text-4xl">🎯</div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default App;
