const stars = [
  { top: '8%', left: '12%', size: 2, duration: 4, delay: 0 },
  { top: '15%', left: '67%', size: 1, duration: 5, delay: 1.2 },
  { top: '22%', left: '34%', size: 3, duration: 3.5, delay: 0.5 },
  { top: '5%', left: '89%', size: 1, duration: 6, delay: 2 },
  { top: '35%', left: '5%', size: 2, duration: 4.5, delay: 0.8 },
  { top: '42%', left: '78%', size: 1, duration: 5.5, delay: 1.5 },
  { top: '55%', left: '23%', size: 2, duration: 3, delay: 0.3 },
  { top: '48%', left: '56%', size: 1, duration: 7, delay: 2.5 },
  { top: '65%', left: '91%', size: 3, duration: 4, delay: 1 },
  { top: '72%', left: '45%', size: 1, duration: 5, delay: 0.7 },
  { top: '80%', left: '15%', size: 2, duration: 6, delay: 1.8 },
  { top: '88%', left: '73%', size: 1, duration: 3.5, delay: 0.2 },
  { top: '18%', left: '50%', size: 2, duration: 4.5, delay: 2.2 },
  { top: '93%', left: '38%', size: 1, duration: 5.5, delay: 1.3 },
  { top: '30%', left: '82%', size: 2, duration: 4, delay: 0.6 },
  { top: '60%', left: '8%', size: 1, duration: 6.5, delay: 1.9 },
  { top: '75%', left: '62%', size: 3, duration: 3, delay: 0.4 },
  { top: '10%', left: '28%', size: 1, duration: 5, delay: 2.8 },
  { top: '50%', left: '95%', size: 2, duration: 4.5, delay: 1.1 },
  { top: '85%', left: '52%', size: 1, duration: 6, delay: 0.9 },
] as const;

export default function StarField() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {stars.map((star, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white animate-pulse"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: 0.1 + (star.size / 10),
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
