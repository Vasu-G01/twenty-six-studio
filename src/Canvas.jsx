import React, { useEffect, useRef, useState } from "react";
import image from "./image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function Canvas({details}) {
    const scale = window.devicePixelRatio || 1;
    const {startIndex, numImages, duration, size, top, left, zIndex} = details;
    const [index, setIndex] = useState({value : startIndex});
    const [canvasSize, setCanvasSize] = useState(size * 1.4);
    const canvasRef = useRef(null);

    const getResponsiveSize = () => {
        const vw = window.innerWidth;
        const baseSize = size * 1.4;
        if (vw <= 480) {
            return Math.max(90, Math.min(baseSize * 0.65, vw * 0.45));
        }
        if (vw <= 768) {
            return Math.max(110, Math.min(baseSize * 0.85, vw * 0.38));
        }
        if (vw <= 1024) {
            return Math.max(130, Math.min(baseSize * 1.05, vw * 0.34));
        }

        return baseSize;
    };

    useEffect(() => {
        const updateSize = () => {
            setCanvasSize(getResponsiveSize());
        };

        updateSize();
        window.addEventListener("resize", updateSize);
        return () => window.removeEventListener("resize", updateSize);
    }, [size]);

    useGSAP(() => {
        gsap.to(index, {
            value : startIndex + numImages - 1,
            duration : duration,
            repeat : -1,
            ease : "linear",
            onUpdate: () => {
                setIndex({value : Math.round(index.value)})
            }
        })
        gsap.from(canvasRef.current, {
            opacity: 0,
            duration: 1,
            ease : "power2.inOut",
        })
    })

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !image.length) return;

        const context = canvas.getContext("2d");
        const img = new Image();
        img.src = image[index.value];

        const draw = () => {
            const displayWidth = canvas.offsetWidth;
            const displayHeight = canvas.offsetHeight;
            canvas.width = Math.round(displayWidth * scale);
            canvas.height = Math.round(displayHeight * scale);
            context.setTransform(scale, 0, 0, scale, 0, 0);
            context.clearRect(0, 0, displayWidth, displayHeight);
            context.drawImage(img, 0, 0, displayWidth, displayHeight);
        };

        if (img.complete) {
            draw();
        } else {
            img.onload = draw;
        }
    }, [index, canvasSize, scale]);

    return <canvas 
        ref={canvasRef}
        data-scale
        data-scoll-speed={(Math.random() * 0.9 + 0.1).toFixed(1)}
        style={{
            position: "absolute",
            width: `${canvasSize}px`,
            height: `${canvasSize}px`,
            top: `${top}%`,
            left: `${left}%`,
            zIndex: `${zIndex}`,
            maxWidth: "40vw",
            maxHeight: "40vw",
        }} />;
}

export default Canvas;