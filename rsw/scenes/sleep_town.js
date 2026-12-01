// "In This Town You Have to Be Asleep Before 12"
import { setThree, T, D, cl, Classic, someone, world, indoor, grade, loadMouth, renderShot, loadFonts, box, sign, direct, captions, texturize, life } from '../lib/blocky/index.js'

export default {
  async create({ THREE, scene }) {
    setThree(THREE); await loadFonts()
    const w = world({ kind: 'suburb', theme: 'sunny', seed: 19 }); scene.add(w.root); scene.fog = w.fog
    const S = { mouth: await loadMouth(), mood: w.mood }

    // Indoor bedroom far from the suburb street
    S.room = indoor({ kind: 'bedroom', at: [300, 0, 0], seed: 22 }); scene.add(S.room)

    // Street curfew sign on sidewalk
    const post = new T.Group()
    box(post, 0.35, 5.5, 0.35, '#444b57', 0, 2.75, 0)
    const sb = sign('CURFEW\n12:00 AM\nSLEEP!', 4.2, 2.8, '#d8322c', '#ffffff', 120)
    sb.position.set(0, 4.6, 0.22); post.add(sb)
    post.position.set(-4.5, 0, 7.5); texturize(post); scene.add(post)

    // Cast
    const C = (o) => { const c = Classic(o); scene.add(c.root); return c }
    S.kid = C({ name: 'kid', skin: '#e8c09c', top: { kind: 'hoodie', color: '#2b7de9' }, pants: { kind: 'jeans' }, hair: { style: 'swept', color: '#3b281c' }, scale: 0.9, seed: 12 })
    S.patrol = C({ name: 'patrol', skin: '#d8ad88', top: { kind: 'uniform', color: '#1f2b4d' }, pants: { kind: 'plain', color: '#171c2b' }, hair: { style: 'none' }, scale: 1.08, seed: 25 })
    S.patrol.wear('cap', '#18223d')
    S.mayor = C({ name: 'mayor', skin: '#dfba98', top: { kind: 'suit', color: '#2b3a67', tie: '#c0262d' }, pants: { kind: 'plain', color: '#232733' }, hair: { style: 'swept', color: '#4a3a2c' }, scale: 1.05, seed: 4 })
    S.mayor.wear('tophat', '#18181c')

    // Briefcase prop (carried)
    S.brief = new T.Group()
    box(S.brief, 1.4, 1.0, 0.35, '#5a3821', 0, 0, 0)
    box(S.brief, 0.5, 0.2, 0.15, '#2b1b10', 0, 0.6, 0)
    S.brief.userData.carried = true; texturize(S.brief); scene.add(S.brief)

    S.cast = [S.kid, S.patrol, S.mayor]
    S.L = life(w, { people: 5, cars: 0, seed: 19, stage: [[0, 0, 12], [-4.5, 0, 7.5]] }); scene.add(S.L.root)
    return S
  },

  update(env) {
    const { state: S, globalT: t, index: k, raw } = env
    const d = direct(env, [...S.cast, ...S.L.people])
    const { kid, patrol, mayor, brief } = S
    brief.visible = false
    let place = [0, 0, 12]
    let mode = 'day'

    if (k === 0) {
      // Beat 1: "In this town, you have to be asleep before midnight."
      const c = d.cut('midnight')
      d.walkTo(kid, [-1.5, 16], [-1.5, 8], 'happy', 2.4)
      d.talk(kid)
      if (c === 0) d.shot('wide', kid, { side: 28 })
      else d.closeUp(kid, { side: -18, tight: 1.1 })
    } else if (k === 1) {
      // Beat 2: "Not suggested. Not recommended. Required."
      const c = d.cut('recommended', 'required')
      d.show(kid, -1.5, 0, 9.5, 15, c === 2 ? 'shocked' : 'stern')
      d.talk(kid)
      if (c === 0) d.closeUp(kid, { side: 20, tight: 1.0 })
      else if (c === 1) d.closeUp(kid, { side: -22, tight: 0.9 })
      else d.insert('sign', 'ASLEEP BY 12:00\nREQUIRED', { color: '#d8322c' })
    } else if (k === 2) {
      // Beat 3: "Every night at 11:59, the whole town shuts down."
      mode = 'night'
      const c = d.cut('11:59')
      if (c === 0) d.insert('clock', '11:59')
      else {
        d.show(kid, 0, 0, 11, 180, 'nervous')
        d.shot('wide', kid, { side: 145 })
      }
    } else if (k === 3) {
      // Beat 4: "Shops close. Streets empty. Everyone in bed."
      mode = 'night'
      d.walkTo(kid, [1.5, 13], [1.5, 3], 'scared', 4.2)
      d.shot('wide', kid, { side: 150 })
    } else if (k === 4) {
      // Beat 5: "Because if you're awake at midnight, they send the Sleep Patrol."
      mode = 'night'
      const c = d.cut('patrol')
      d.walkTo(patrol, [0, 16], [0, 8], 'stern', 2.8)
      patrol.pose({ armR: [55, 0] })
      if (c === 0) d.shot('low', patrol, { side: 22 })
      else d.closeUp(patrol, { side: -15, tight: 0.95 })
    } else if (k === 5) {
      // Beat 6: "One night, I stayed up playing games. Big mistake."
      place = [300, 0, 0]; mode = 'night'
      const c = d.cut('mistake')
      d.show(kid, 300, 0, 2.5, 180, c === 0 ? 'wired' : 'nervous')
      kid.pose({ armL: [50, -10], armR: [50, 10] })
      d.talk(kid)
      if (c === 0) d.shot('medium', kid, { side: 35 })
      else d.closeUp(kid, { side: -20, tight: 0.95 })
    } else if (k === 6) {
      // Beat 7: "11:58. 11:59."
      place = [300, 0, 0]; mode = 'night'
      const c = d.cut('11:59')
      d.insert('clock', c === 0 ? '11:58' : '11:59')
    } else if (k === 7) {
      // Beat 8: "Midnight. The door knocked."
      place = [300, 0, 0]; mode = 'night'
      const c = d.cut('knocked')
      if (c === 0) d.insert('clock', '12:00')
      else {
        d.show(kid, 300, 0, 2.5, 10, 'shocked')
        kid.pose({ armL: [130, 20], armR: [130, 20] })
        d.shake('knocked', 0.5, 0.35)
        d.closeUp(kid, { side: 15, tight: 0.9 })
      }
    } else if (k === 8) {
      // Beat 9: "I hid under my blanket. Rookie mistake."
      place = [300, 0, 0]; mode = 'night'
      d.show(kid, 300, -0.5, 2.2, 20, 'scared')
      kid.touching = true
      kid.pose({ torso: [25, 0, 0], armL: [110, 15], armR: [110, 15] })
      d.shot('medium', kid, { side: -35 })
    } else if (k === 9) {
      // Beat 10: "The Sleep Patrol doesn't check under blankets. They just wait."
      place = [300, 0, 0]; mode = 'night'
      const c = d.cut('wait')
      d.show(kid, 299.2, 0, 2.5, 25, 'nervous')
      d.show(patrol, 301.2, 0, 2.0, -35, 'stern')
      patrol.pose({ armL: [45, -35], armR: [45, 35] })
      if (c === 0) d.shot('medium', patrol, { side: 20 })
      else d.closeUp(patrol, { side: 0, tight: 0.9 })
    } else if (k === 10) {
      // Beat 11: "Three minutes later, I was out cold."
      place = [300, 0, 0]; mode = 'night'
      d.show(kid, 299.5, 0, 2.4, 15, 'asleep')
      kid.pose({ head: [22, 0, 8], armL: [10, 5], armR: [10, 5] })
      d.show(patrol, 301.5, 0, 2.0, -30, 'smug')
      d.shot('medium', kid, { side: 25 })
    } else if (k === 11) {
      // Beat 12: "Then I heard the mayor got caught too. At 12:05."
      mode = 'night'
      const c = d.cut('12:05')
      if (c === 1) d.insert('clock', '12:05')
      else {
        d.show(mayor, -1.5, 0, 10, 20, 'shocked')
        d.show(patrol, 1.5, 0, 9.5, -35, 'stern')
        d.shot('medium', mayor, { side: 20 })
      }
    } else if (k === 12) {
      // Beat 13: "He tried to claim he was sleepwalking. In a suit. With a briefcase."
      mode = 'night'
      const c = d.cut('suit', 'briefcase')
      d.walkTo(mayor, [-2.5, 11], [1.5, 9], 'sleepy', 1.8)
      mayor.pose({ armL: [85, 0], armR: [85, 0] })
      brief.visible = true
      brief.position.set(mayor.root.position.x + 1.1, 1.6, mayor.root.position.z + 0.5)
      if (c === 0) d.shot('medium', mayor, { side: 30 })
      else if (c === 1) d.closeUp(mayor, { side: -15, tight: 1.0 })
      else d.shot('wide', mayor, { side: 45 })
    } else {
      // Beat 14: "Now everyone's in bed by eleven. Even me."
      place = [300, 0, 0]; mode = 'night'
      d.show(kid, 300, 0, 2.5, 10, 'asleep')
      kid.pose({ head: [15, 0, 5] })
      d.closeUp(kid, { side: 18, tight: 1.05 })
      S.tone = 'warm'
    }

    if (place[0] < 100) S.L.step(t)
    S.mood(mode, place)
    d.done()
  },

  render({ renderer, scene, camera, state }) {
    renderer.toneMapping = T.NoToneMapping
    renderShot(renderer, scene, camera, { dof: state.dof })
  },

  overlay(env) {
    grade(env.ctx, env.W, env.H, { look: env.state.tone ?? 'none' })
    captions(env)
  },
}
