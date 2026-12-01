// "In this world, every lie makes you 2 inches shorter." hook of The Pool: a politician shrinks on each lie.
import { setThree, T, D, cl, Classic, someone, world, loadMouth, renderShot, loadFonts, mat, box, sign, direct, captions, texturize } from '../lib/blocky/index.js'

export default {
  async create({ THREE, scene }) {
    setThree(THREE); await loadFonts()
    const w = world({ kind: 'plaza', theme: 'sunny', seed: 31 }); scene.add(w.root); scene.fog = w.fog
    const pol = Classic({ name: 'pol', skin: '#d9ad8a', top: { kind: 'suit', color: '#2b3a67', tie: '#c0262d' }, pants: { kind: 'plain', color: '#232733', shoes: '#16161a' }, hair: { style: 'swept', color: '#4a3a2c' }, seed: 4 })
    pol.wear('tophat', '#18181c'); scene.add(pol.root)
    const fan = [11, 12, 13, 14].map((s, i) => { const c = someone(s); scene.add(c.root); return c })
    return { pol, fan, all: [pol, ...fan], mood: w.mood, mouth: await loadMouth() }
  },
  update(env) {
    const { state: S, raw } = env, d = direct(env, S.all), { pol } = S
    const n = d.cut('lie', 'inches', 'shorter')
    const ramp = (word, a, b, len) => cl((raw - d.at(word)) / len) * (b - a) + a
    const scaleFor = raw < d.at('lie') ? 1.0 : raw < d.at('inches') ? ramp('lie', 1.0, 0.82, 0.35) : raw < d.at('shorter') ? ramp('inches', 0.82, 0.62, 0.35) : ramp('shorter', 0.62, 0.36, 0.4)
    d.show(pol, 0, 0, 8.5, 0, n === 0 ? 'smirk' : n === 3 ? 'tear' : 'shock'); d.talk(pol);
    pol.root.scale.multiplyScalar(scaleFor)
    S.fan.forEach((c, i) => d.show(c, -7.5 + i * 5, 0, 2.5 + (i % 2) * 1.5, i * 8 - 12, n >= 1 ? 'shock' : 'smile'))
    d.cam([0, 3.6, 19.5], [0, 3.2, 8.5], 44)       // one locked camera for the whole clip: only the character moves
    S.mood('day', [0, 0, 0]); d.done()
  },
  render({ renderer, scene, camera, state }) { renderer.toneMapping = T.NoToneMapping; renderShot(renderer, scene, camera, { dof: state.dof }) },
  overlay(env) {},
}
