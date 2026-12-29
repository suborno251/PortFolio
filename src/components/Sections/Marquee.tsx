export default function Marquee() {
  const content = (
    <span>
      LARAVEL <i>✦</i> NODE.JS <i>✦</i> REACT <i>✦</i> NEXT.JS <i>✦</i> TYPESCRIPT <i>✦</i>{' '}
      FASTAPI <i>✦</i> POSTGRESQL <i>✦</i> MONGODB <i>✦</i> REDIS <i>✦</i> ONNX <i>✦</i>{' '}
      DOCKER <i>✦</i> AWS ECR/EC2 <i>✦</i> GITHUB ACTIONS <i>✦</i> EXPRESS <i>✦</i> GOOGLE GEMINI <i>✦</i>{' '}
    </span>
  );

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {content}
        {content}
      </div>
    </div>
  );
}
