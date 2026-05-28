// import React, { useRef, useEffect } from 'react';

// export function StarCanvas({ size = 80, fillColor = '#faec9b' }) {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext('2d');
    
//     // Configuration des dimensions du dessin
//     const cx = size / 2;
//     const cy = size / 2;
//     const spikes = 5;
//     const outerRadius = size * 0.45; // S'adapte à la taille du canvas
//     const innerRadius = size * 0.20;

//     ctx.clearRect(0, 0, size, size);

//     let rot = (Math.PI / 2) * 3;
//     let x = cx;
//     let y = cy;
//     const step = Math.PI / spikes;

//     ctx.beginPath();
//     ctx.moveTo(cx, cy - outerRadius);

//     for (let i = 0; i < spikes; i++) {
//       x = cx + Math.cos(rot) * outerRadius;
//       y = cy + Math.sin(rot) * outerRadius;
//       ctx.lineTo(x, y);
//       rot += step;

//       x = cx + Math.cos(rot) * innerRadius;
//       y = cy + Math.sin(rot) * innerRadius;
//       ctx.lineTo(x, y);
//       rot += step;
//     }

//     ctx.lineTo(cx, cy - outerRadius);
//     ctx.closePath();

//     // Remplissage de l'étoile (pas de bordure pour que ce soit plus moderne/clean)
//     ctx.fillStyle = fillColor;
//     ctx.fill();

//   }, [size, fillColor]);

//   return <canvas ref={canvasRef} width={size} height={size} />;
// }






// import React, { useRef, useEffect } from 'react';

// export function StarCanvas({ size = 60, fillColor = '#faec9b' }) {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext('2d');

//     const cx = size / 2;
//     const cy = size / 2;
//     const spikes = 5;
    
    // MODIFICATION ICI : 
    // outerRadius à 0.5 prend 100% de la demi-largeur (bord à bord).
    // innerRadius est ajusté proportionnellement à 0.20 pour garder une belle forme.
//     const outerRadius = size * 0.5; 
//     const innerRadius = size * 0.20; 
//     const step = Math.PI / spikes;

//     let angleAnimation = 0;
//     let animationFrameId;

//     const draw = () => {
//       ctx.clearRect(0, 0, size, size);

//       let baseRotation = (Math.PI / 2) * 3 + Math.sin(angleAnimation) * 0.15;
//       let rot = baseRotation;

//       ctx.beginPath();
      
//       for (let i = 0; i < spikes; i++) {
//         let x = cx + Math.cos(rot) * outerRadius;
//         let y = cy + Math.sin(rot) * outerRadius;
//         ctx.lineTo(x, y);
//         rot += step;

//         x = cx + Math.cos(rot) * innerRadius;
//         y = cy + Math.sin(rot) * innerRadius;
//         ctx.lineTo(x, y);
//         rot += step;
//       }

//       ctx.closePath();
//       ctx.fillStyle = fillColor;
//       ctx.fill();

//       angleAnimation += 0.03; 
//       animationFrameId = requestAnimationFrame(draw);
//     };

//     draw();

//     return () => cancelAnimationFrame(animationFrameId);
//   }, [size, fillColor]);

//   return <canvas ref={canvasRef} width={size} height={size} />;
// }




import React, { useRef, useEffect } from 'react';

export function StarCanvas({ size = 60, fillColor = '#faec9b' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const cx = size / 2;
    const cy = size / 2;
    const spikes = 5;
    
    // L'étoile frôle les bords (0.48 évite que l'oscillation ne la coupe d'un pixel)
    const outerRadius = size * 0.48; 
    const innerRadius = size * 0.20; 
    const step = Math.PI / spikes;

    let angleAnimation = 0;
    let animationFrameId;

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      let baseRotation = (Math.PI / 2) * 3 + Math.sin(angleAnimation) * 0.15;
      let rot = baseRotation;

      ctx.beginPath();
      
      for (let i = 0; i < spikes; i++) {
        let x = cx + Math.cos(rot) * outerRadius;
        let y = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
      }

      ctx.closePath();
      ctx.fillStyle = fillColor;
      ctx.fill();

      angleAnimation += 0.03; 
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animationFrameId);
  }, [size, fillColor]);

  return <canvas ref={canvasRef} width={size} height={size} style={{ display: 'block' }} />;
}