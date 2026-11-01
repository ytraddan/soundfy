import styles from './Loader.module.scss';

export default function Loader() {
  return (
    <svg
      width="217"
      height="240"
      viewBox="0 0 217 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.loader}
    >
      <mask id="stroke0_1_2843">
        <path
          d="M95.1138 11.8962L21.6837 54.2188C13.4234 58.9797 8.33333 67.7885 8.33333 77.3226V161.889C8.33333 171.423 13.4234 180.232 21.6837 184.993L95.1138 227.315C103.356 232.066 113.504 232.066 121.746 227.315L195.176 184.993C203.437 180.232 208.527 171.423 208.527 161.889V77.3227C208.527 67.7885 203.437 58.9797 195.176 54.2188L121.746 11.8962C113.504 7.14582 103.356 7.14581 95.1138 11.8962Z"
          strokeWidth="16.6667"
          strokeLinecap="round"
          stroke="white"
        />
      </mask>
      <g
        clipPath="url(#paint0_angular_1_2843_clip_path)"
        data-figma-skip-parse="true"
        mask="url(#stroke0_1_2843)"
      >
        <g transform="matrix(-0.00115054 -0.102692 -0.0890861 0.00100385 108.43 119.606)">
          <foreignObject
            x="-1988.65"
            y="-1988.65"
            width="3977.3"
            height="3977.3"
          >
            <div className={styles.gradient} />
          </foreignObject>
        </g>
      </g>
    </svg>
  );
}
