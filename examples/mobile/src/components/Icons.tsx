import type React from 'react';
import Svg, { Circle, Line, Path, Polyline, Rect } from 'react-native-svg';

export type IconName =
  | 'home'
  | 'compass'
  | 'luggage'
  | 'user'
  | 'plus'
  | 'search'
  | 'sliders'
  | 'heart'
  | 'star'
  | 'pin'
  | 'calendar'
  | 'back'
  | 'close'
  | 'check'
  | 'sun'
  | 'moon'
  | 'alert'
  | 'clock'
  | 'layers'
  | 'trash'
  | 'eye'
  | 'eyeOff'
  | 'palette'
  | 'chevronDown';

export const Icon: React.FC<{
  name: IconName;
  size?: number;
  color: string;
  filled?: boolean;
}> = ({ name, size = 20, color, filled = false }) => {
  const strokeProps = {
    stroke: color,
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  let body: React.ReactNode = null;
  switch (name) {
    case 'home':
      body = (
        <>
          <Path {...strokeProps} d="M3 10.5 12 3l9 7.5" />
          <Path {...strokeProps} d="M5 9.5V20h14V9.5" />
        </>
      );
      break;
    case 'compass':
      body = (
        <>
          <Circle {...strokeProps} cx={12} cy={12} r={9} />
          <Path {...strokeProps} d="m16 8-2 6-6 2 2-6 6-2Z" />
        </>
      );
      break;
    case 'luggage':
      body = (
        <>
          <Rect {...strokeProps} x={4} y={7} width={16} height={13} rx={3} />
          <Path {...strokeProps} d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
          <Line {...strokeProps} x1={9} y1={7} x2={9} y2={20} />
          <Line {...strokeProps} x1={15} y1={7} x2={15} y2={20} />
        </>
      );
      break;
    case 'user':
      body = (
        <>
          <Circle {...strokeProps} cx={12} cy={8} r={4} />
          <Path {...strokeProps} d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" />
        </>
      );
      break;
    case 'plus':
      body = <Path {...strokeProps} d="M12 5v14M5 12h14" />;
      break;
    case 'search':
      body = (
        <>
          <Circle {...strokeProps} cx={11} cy={11} r={7} />
          <Path {...strokeProps} d="m20 20-3.5-3.5" />
        </>
      );
      break;
    case 'sliders':
      body = (
        <>
          <Line {...strokeProps} x1={4} y1={7} x2={20} y2={7} />
          <Line {...strokeProps} x1={4} y1={17} x2={20} y2={17} />
          <Circle {...strokeProps} cx={9} cy={7} r={2} fill={color} />
          <Circle {...strokeProps} cx={15} cy={17} r={2} fill={color} />
        </>
      );
      break;
    case 'heart':
      body = (
        <Path
          {...strokeProps}
          fill={filled ? color : 'none'}
          d="M20.4 4.6a5.5 5.5 0 0 0-7.8 0L12 5.2l-.6-.6a5.5 5.5 0 0 0-7.8 7.8l.6.6L12 20.8l7.8-7.8.6-.6a5.5 5.5 0 0 0 0-7.8Z"
        />
      );
      break;
    case 'star':
      body = (
        <Path
          {...strokeProps}
          fill={filled ? color : 'none'}
          d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.9L12 3Z"
        />
      );
      break;
    case 'pin':
      body = (
        <>
          <Path {...strokeProps} d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
          <Circle {...strokeProps} cx={12} cy={10} r={3} />
        </>
      );
      break;
    case 'calendar':
      body = (
        <>
          <Rect {...strokeProps} x={3} y={5} width={18} height={16} rx={2.5} />
          <Line {...strokeProps} x1={16} y1={3} x2={16} y2={7} />
          <Line {...strokeProps} x1={8} y1={3} x2={8} y2={7} />
          <Line {...strokeProps} x1={3} y1={10} x2={21} y2={10} />
        </>
      );
      break;
    case 'back':
      body = <Polyline {...strokeProps} points="15 18 9 12 15 6" />;
      break;
    case 'close':
      body = <Path {...strokeProps} d="M18 6 6 18M6 6l12 12" />;
      break;
    case 'check':
      body = <Polyline {...strokeProps} points="20 6 9 17 4 12" />;
      break;
    case 'sun':
      body = (
        <>
          <Circle {...strokeProps} cx={12} cy={12} r={4} />
          <Path
            {...strokeProps}
            d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
          />
        </>
      );
      break;
    case 'moon':
      body = <Path {...strokeProps} d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />;
      break;
    case 'alert':
      body = (
        <>
          <Path {...strokeProps} d="M12 3 2 20h20L12 3Z" />
          <Line {...strokeProps} x1={12} y1={9} x2={12} y2={13} />
          <Circle cx={12} cy={17} r={0.8} fill={color} />
        </>
      );
      break;
    case 'clock':
      body = (
        <>
          <Circle {...strokeProps} cx={12} cy={12} r={9} />
          <Polyline {...strokeProps} points="12 7 12 12 15.5 14" />
        </>
      );
      break;
    case 'layers':
      body = (
        <>
          <Path {...strokeProps} d="m12 3 9 5-9 5-9-5 9-5Z" />
          <Path {...strokeProps} d="m3 12 9 5 9-5" />
          <Path {...strokeProps} d="m3 16 9 5 9-5" />
        </>
      );
      break;
    case 'trash':
      body = (
        <>
          <Path {...strokeProps} d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
        </>
      );
      break;
    case 'eye':
      body = (
        <>
          <Path {...strokeProps} d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" />
          <Circle {...strokeProps} cx={12} cy={12} r={3} />
        </>
      );
      break;
    case 'eyeOff':
      body = (
        <>
          <Path {...strokeProps} d="m3 3 18 18M10.6 10.6A2 2 0 0 0 13.4 13.4" />
          <Path
            {...strokeProps}
            d="M9.9 5.2A9.8 9.8 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C4 8.4 2 12 2 12s4 7 10 7c1.6 0 3-.4 4.3-1"
          />
        </>
      );
      break;
    case 'palette':
      body = (
        <>
          <Path
            {...strokeProps}
            d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 1.8-4.2 1.8 1.8 0 0 1 1.3-3H18a3 3 0 0 0 3-3c0-4.4-4-7.8-9-7.8Z"
          />
          <Circle cx={8} cy={11} r={1} fill={color} />
          <Circle cx={10.5} cy={7.5} r={1} fill={color} />
          <Circle cx={14.5} cy={7.5} r={1} fill={color} />
        </>
      );
      break;
    case 'chevronDown':
      body = <Polyline {...strokeProps} points="6 9 12 15 18 9" />;
      break;
  }

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {body}
    </Svg>
  );
};
