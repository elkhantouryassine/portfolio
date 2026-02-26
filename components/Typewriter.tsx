import React, { useEffect, useState } from "react";

interface TypewriterProps {
  text: string;
  speed?: number; 
}

const Typewriter: React.FC<TypewriterProps> = ({ text, speed = 40 }) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(index));
      index++;

      if (index >= text.length) {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <span>{displayedText}</span>;
};

export default Typewriter;
