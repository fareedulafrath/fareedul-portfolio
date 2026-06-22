import { useInView } from 'react-intersection-observer';
import { useCountUp } from '../../hooks/useCountUp';

const StatCounter = ({ value, label, suffix = '', prefix = '' }) => {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });
  const numericValue = parseFloat(value.toString().replace(/[^0-9.]/g, ''));
  const count = useCountUp(numericValue, 2000, inView);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-black gradient-text mb-1">
        {prefix}{count}{suffix}
      </div>
      <div className="text-text-secondary text-sm font-medium">{label}</div>
    </div>
  );
};

export default StatCounter;
