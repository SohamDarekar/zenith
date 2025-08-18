import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface TrueFocusProps {
    sentence?: string;
    blurAmount?: number;
    borderColor?: string;
    glowColor?: string;
    animationDuration?: number;
    textSize?: string;
    compact?: boolean;
    textColor?: string;
}

interface FocusRect {
    x: number;
    y: number;
    width: number;
    height: number;
}

const TrueFocus: React.FC<TrueFocusProps> = ({
    sentence = "Zenith: The Art of Focused Work",
    blurAmount = 9,
    borderColor = "#a855f7", // Purple color
    glowColor = "rgba(168, 85, 247, 0.6)", // Purple glow
    animationDuration = 0.3,
    textSize = "text-[3rem]",
    compact = false,
    textColor,
}) => {
    const words = sentence.split(" ");
    const [isHovering, setIsHovering] = useState<boolean>(false);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const focusedWordRef = useRef<HTMLSpanElement | null>(null);
    const [focusRect, setFocusRect] = useState<FocusRect>({ x: 0, y: 0, width: 0, height: 0 });

    const updateFocusRect = () => {
        if (!focusedWordRef.current || !containerRef.current) return;

        const parentRect = containerRef.current.getBoundingClientRect();
        const wordRect = focusedWordRef.current.getBoundingClientRect();

        setFocusRect({
            x: wordRect.left - parentRect.left,
            y: wordRect.top - parentRect.top,
            width: wordRect.width,
            height: wordRect.height,
        });
    };

    const handleMouseEnter = () => {
        setIsHovering(true);
        updateFocusRect();
    };

    const handleMouseLeave = () => {
        setIsHovering(false);
    };

    return (
        <div
            className={`relative flex ${compact ? 'gap-2' : 'gap-4'} justify-center items-center ${compact ? '' : 'flex-wrap'}`}
            ref={containerRef}
        >
            {words.map((word, index) => {
                const isFocusedWord = word === "Focused";
                return (
                    <span
                        key={index}
                        ref={isFocusedWord ? focusedWordRef : null}
                        className={`relative ${textSize} font-black ${textColor || 'text-gray-900 dark:text-white'} ${compact ? 'whitespace-nowrap' : ''}`}
                        style={{
                            filter: isFocusedWord && !isHovering ? `blur(${blurAmount}px)` : 'blur(0px)',
                            transition: `filter ${animationDuration}s ease`,
                            cursor: isFocusedWord ? 'pointer' : 'default',
                        } as React.CSSProperties}
                        onMouseEnter={isFocusedWord ? handleMouseEnter : undefined}
                        onMouseLeave={isFocusedWord ? handleMouseLeave : undefined}
                    >
                        {word}
                    </span>
                );
            })}

            {/* Animated purple borders that only show on hover */}
            <motion.div
                className="absolute top-0 left-0 pointer-events-none box-border border-0"
                animate={{
                    x: focusRect.x,
                    y: focusRect.y,
                    width: focusRect.width,
                    height: focusRect.height,
                    opacity: isHovering ? 1 : 0,
                }}
                transition={{
                    duration: animationDuration,
                }}
                style={{
                    "--border-color": borderColor,
                    "--glow-color": glowColor,
                } as React.CSSProperties}
            >
                <span
                    className="absolute w-4 h-4 border-[3px] rounded-[3px] top-[-10px] left-[-10px] border-r-0 border-b-0"
                    style={{
                        borderColor: "var(--border-color)",
                        filter: "drop-shadow(0 0 4px var(--border-color))",
                    }}
                ></span>
                <span
                    className="absolute w-4 h-4 border-[3px] rounded-[3px] top-[-10px] right-[-10px] border-l-0 border-b-0"
                    style={{
                        borderColor: "var(--border-color)",
                        filter: "drop-shadow(0 0 4px var(--border-color))",
                    }}
                ></span>
                <span
                    className="absolute w-4 h-4 border-[3px] rounded-[3px] bottom-[-10px] left-[-10px] border-r-0 border-t-0"
                    style={{
                        borderColor: "var(--border-color)",
                        filter: "drop-shadow(0 0 4px var(--border-color))",
                    }}
                ></span>
                <span
                    className="absolute w-4 h-4 border-[3px] rounded-[3px] bottom-[-10px] right-[-10px] border-l-0 border-t-0"
                    style={{
                        borderColor: "var(--border-color)",
                        filter: "drop-shadow(0 0 4px var(--border-color))",
                    }}
                ></span>
            </motion.div>
        </div>
    );
};

export default TrueFocus;
