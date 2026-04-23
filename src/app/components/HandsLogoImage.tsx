import exampleImage from 'figma:asset/6674c7f88fdcb12cd6022c2e970519e8994d996c.png';

interface HandsLogoImageProps {
  className?: string;
}

export function HandsLogoImage({ className = "w-5 h-5" }: HandsLogoImageProps) {
  return (
    <div className={`${className} rounded-full overflow-hidden bg-white/10 backdrop-blur-sm`}>
      <img
        src={exampleImage}
        alt="Hope Foundation - Hands Holding Together"
        className="w-full h-full object-cover object-center filter brightness-0 invert"
        style={{
          filter: 'brightness(0) invert(1) contrast(1.2)'
        }}
      />
    </div>
  );
}