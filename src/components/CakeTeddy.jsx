import { useEffect, useRef } from 'react'
import carry1 from '../assets/teddy-carry1.webp'
import carry2 from '../assets/teddy-carry2.webp'
import stand from '../assets/teddy-stand.webp'
import happy from '../assets/teddy-happy.webp'
import laugh from '../assets/teddy-laugh.webp'
import wave from '../assets/teddy-wave.webp'
import { CANDLE_X } from './CakeCandles'

// Teddy flies in from the top, places the candles one by one without pausing, then settles on the right of the cake.
const W = 272 // teddy width in cake-photo pixels
const pos = (x, y) => ({ left: `${x / 905 * 100}%`, top: `${y / 996 * 100}%` })
const at = (cx, cy) => pos(cx - W * .77, cy - W * .68) // where the carried candles are inside the picture

export default function CakeTeddy({ onPlace }) {
  const ref = useRef(null), img = useRef(null)
  useEffect(() => {
    const el = ref.current
    let dead = false, anim, timer
    const fly = async (to, ms) => {
      anim = el.animate([{ left: el.style.left, top: el.style.top }, to], { duration: ms, easing: 'ease-in-out', fill: 'forwards' })
      await anim.finished
      Object.assign(el.style, to); anim.cancel()
    }
    Object.assign(el.style, pos(250, -900))
    const run = async () => {
      for (let i = 0; i < CANDLE_X.length; i++) {
        img.current.src = i % 2 ? carry2 : carry1
        await fly(at(CANDLE_X[i] + 14, 105), i ? 620 : 1500)
        if (dead) return
        onPlace(i + 1)
      }
      img.current.src = stand
      await fly(pos(630, 80), 1100)
      const seq = [wave, happy, wave, laugh]
      let n = 0
      const loop = () => { img.current.src = seq[n++ % 4]; timer = setTimeout(loop, 550) }
      if (!dead) loop()
    }
    timer = setTimeout(() => run().catch(() => {}), 700)
    return () => { dead = true; clearTimeout(timer); anim && anim.cancel() }
  }, [onPlace])
  return <div ref={ref} className="cake-teddy" aria-hidden="true" style={pos(250, -900)}><img ref={img} src={carry1} alt="" draggable={false} /></div>
}
