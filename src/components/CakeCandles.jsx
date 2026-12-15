import './CakeCandles.css'

// Pastel striped candles, same colours as the ones the teddy carries. Positions are in cake-photo pixels (905 x 996).
const X = [313, 373, 435, 497, 561]
const COL = [['#f4a9c4', '#fbe0ea'], ['#f7d77a', '#fdf0c4'], ['#9fc6ee', '#dcebfa'], ['#c3a6e6', '#e9defa'], ['#f4a9c4', '#fbe0ea']]
export const CANDLE_X = X

export default function CakeCandles({ placed, brightness }) {
  return (
    <div className="cake-candles" aria-hidden="true" style={{ filter: `brightness(${brightness})` }}>
      {X.map((x, i) => {
        const [a, b] = COL[i]
        return <span key={i} className={`pastel-candle${placed > i ? ' on' : ''}`} style={{
          left: `${(x + 4) / 905 * 100}%`, top: `${104 / 996 * 100}%`, width: `${20 / 905 * 100}%`, height: '14.4%',
          background: `linear-gradient(90deg,#3a10204d,#0000 22%,#ffffffb3 34%,#0000 48%,#0000 68%,#3a102066),linear-gradient(180deg,#ffd9904d,#0000 25%),repeating-linear-gradient(148deg,${a} 0 5px,${b} 5.5px 9px,${a} 9.5px 10px)`,
        }} />
      })}
    </div>
  )
}
