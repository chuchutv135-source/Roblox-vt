// "In This World When You Turn 18 Your Soulmates Name Appears On Your Wrist"
import { setThree, T, D, cl, Classic, world, indoor, grade, loadMouth, renderShot, loadFonts, direct, captions, life } from '../lib/blocky/index.js'

export default {
  async create({ THREE, scene }) {
    setThree(THREE); await loadFonts()
    const w = world({ kind: 'city', theme: 'sunny', seed: 42 }); scene.add(w.root); scene.fog = w.fog
    const S = { mouth: await loadMouth(), mood: w.mood }

    // Indoor bedroom and classroom placed far apart
    S.bedroom = indoor({ kind: 'bedroom', at: [300, 0, 0], seed: 31 }); scene.add(S.bedroom)
    S.classroom = indoor({ kind: 'classroom', at: [-300, 0, 0], seed: 35 }); scene.add(S.classroom)

    const C = (o) => { const c = Classic(o); scene.add(c.root); return c }
    S.hero = C({ name: 'hero', skin: '#e8c09c', top: { kind: 'hoodie', color: '#e84a5f' }, pants: { kind: 'jeans' }, hair: { style: 'swept', color: '#2b201a' }, scale: 0.92, seed: 8 })
    S.leo = C({ name: 'leo', skin: '#d8ad88', top: { kind: 'jacket', color: '#2b7de9', print: 'none' }, pants: { kind: 'jeans' }, hair: { style: 'messy', color: '#4a3222' }, scale: 0.95, seed: 15 })
    S.maya = C({ name: 'maya', skin: '#f0c9a6', top: { kind: 'hoodie', color: '#f2b233' }, pants: { kind: 'jeans' }, hair: { style: 'long', color: '#3b2416' }, scale: 0.9, seed: 21 })
    S.teacher = C({ name: 'teacher', skin: '#e2bb98', top: { kind: 'tee', color: '#6c4bb5' }, pants: { kind: 'plain', color: '#2e2b38' }, hair: { style: 'bun', color: '#5a3825' }, scale: 1.06, seed: 29 })
    S.alex = C({ name: 'alex', skin: '#dfba98', top: { kind: 'jacket', color: '#2e9c6a', print: 'none' }, pants: { kind: 'jeans' }, hair: { style: 'swept', color: '#1e1b24' }, scale: 0.96, seed: 37 })

    S.cast = [S.hero, S.leo, S.maya, S.teacher, S.alex]
    S.L = life(w, { people: 6, cars: 0, seed: 42, stage: [[0, 0, 11], [2, 0, 10]] }); scene.add(S.L.root)
    return S
  },

  update(env) {
    const { state: S, globalT: t, index: k } = env
    const d = direct(env, [...S.cast, ...S.L.people])
    const { hero, leo, maya, teacher, alex } = S
    let place = [0, 0, 11]
    let mode = 'day'

    if (k === 0) {
      // Beat 1: "In this world, when you turn 18, your soulmate's name appears on your wrist."
      const c = d.cut('18', 'wrist')
      d.walkTo(hero, [-1.5, 16], [-1.5, 9], 'happy', 2.4)
      d.talk(hero)
      if (c === 0) d.shot('wide', hero, { side: 25 })
      else if (c === 1) d.closeUp(hero, { side: -18, tight: 1.0 })
      else { hero.pose({ armR: [75, -15] }); d.closeUp(hero, { side: 22, tight: 0.9 }) }
    } else if (k === 1) {
      // Beat 2: "Everyone celebrates the second the letters show up."
      d.show(hero, -2.8, 0, 10, 20, 'happy')
      d.show(leo, 2.8, 0, 10, -20, 'happy')
      leo.pose({ armL: [140, 10], armR: [140, 10] })
      d.burst('confetti', 'celebrates', [0, 3.5, 10], { n: 24, size: 1.3 })
      d.shot('medium', hero, { side: 15 })
    } else if (k === 2) {
      // Beat 3: "My best friend Leo got Emma. Right at midnight."
      const c = d.cut('Emma', 'midnight')
      d.show(leo, 0, 0, 10, 10, 'happy')
      leo.pose({ armR: [80, -10] })
      if (c === 0) d.closeUp(leo, { side: 15, tight: 0.95 })
      else if (c === 1) d.insert('note', 'WRIST:\nEMMA ♥')
      else d.insert('clock', '00:00')
    } else if (k === 3) {
      // Beat 4: "Last night, I finally turned 18."
      place = [300, 0, 0]; mode = 'night'
      const c = d.cut('18')
      if (c === 0) d.insert('clock', '00:00')
      else {
        d.show(hero, 300, 0, 2.5, 10, 'wired')
        d.talk(hero)
        d.closeUp(hero, { side: -15, tight: 0.95 })
      }
    } else if (k === 4) {
      // Beat 5: "I looked down at my wrist, waiting for a name."
      place = [300, 0, 0]; mode = 'night'
      d.show(hero, 300, 0, 2.5, 15, 'nervous')
      hero.pose({ head: [24, 0, 0], armR: [75, -20] })
      d.closeUp(hero, { side: 20, tight: 0.9 })
    } else if (k === 5) {
      // Beat 6: "Instead, it just said: ERROR 404."
      place = [300, 0, 0]; mode = 'night'
      const c = d.cut('404')
      if (c === 0) d.insert('sign', 'WRIST:\nERROR 404', { color: '#d8322c' })
      else {
        d.show(hero, 300, 0, 2.5, 10, 'shocked')
        hero.pose({ armL: [130, 20], armR: [130, 20] })
        d.shake('404', 0.45, 0.35)
        d.closeUp(hero, { side: 0, tight: 0.85 })
      }
    } else if (k === 6) {
      // Beat 7: "At school, everyone was comparing wrists."
      place = [-300, 0, 0]
      d.show(hero, -305, 0, 3.5, 20, 'nervous')
      d.show(leo, -300, 0, 3.5, -10, 'happy')
      d.show(maya, -295, 0, 3.5, -25, 'smile')
      leo.pose({ armR: [70, 0] }); maya.pose({ armL: [70, 0] })
      d.shot('wide', leo, { side: 20 })
    } else if (k === 7) {
      // Beat 8: "Leo had Emma. Maya had Liam."
      place = [-300, 0, 0]
      const c = d.cut('Maya')
      d.show(leo, -303.5, 0, 3.5, 15, 'happy')
      d.show(maya, -296.5, 0, 3.5, -15, 'smile')
      if (c === 0) d.closeUp(leo, { side: 15, tight: 0.95 })
      else d.closeUp(maya, { side: -15, tight: 0.95 })
    } else if (k === 8) {
      // Beat 9: "Then the teacher asked to see mine."
      place = [-300, 0, 0]
      const c = d.cut('mine')
      d.show(teacher, -297.5, 0, 2, -40, 'stern')
      d.show(hero, -303, 0, 3.5, 35, 'nervous')
      if (c === 0) { d.talk(teacher); d.shot('medium', teacher, { side: 20 }) }
      else d.closeUp(hero, { side: -15, tight: 0.95 })
    } else if (k === 9) {
      // Beat 10: "I showed my wrist, and the whole room went dead silent."
      place = [-300, 0, 0]
      const c = d.cut('silent')
      d.show(hero, -305, 0, 3.5, 25, 'nervous')
      hero.pose({ armR: [85, -15] })
      d.show(leo, -300, 0, 4.2, -20, 'shocked')
      d.show(maya, -295, 0, 3.8, -30, 'shocked')
      d.show(teacher, -298, 0, -1.5, -35, 'shocked')
      if (c === 0) d.shot('medium', hero, { side: 30 })
      else d.shot('wide', leo, { side: 15 })
    } else if (k === 10) {
      // Beat 11: "Nobody had ever seen an error code before."
      place = [-300, 0, 0]
      const c = d.cut('before')
      d.show(teacher, -297.5, 0, 2, -25, 'shocked')
      d.show(hero, -303, 0, 3.5, 20, 'sad')
      if (c === 0) d.closeUp(teacher, { side: 10, tight: 0.95 })
      else d.closeUp(hero, { side: -10, tight: 0.95 })
    } else if (k === 11) {
      // Beat 12: "Then a new transfer student walked through the door."
      place = [-300, 0, 0]
      d.walkTo(alex, [-302, 5.5], [-300.5, 5.5], 'smile', 1.0)
      d.show(hero, -296, 0, 3.5, -35, 'shocked')
      d.shot('low', alex, { side: 25 })
    } else if (k === 12) {
      // Beat 13: "He rolled up his sleeve, and his wrist said: REBOOTING."
      const c = d.cut('REBOOTING')
      d.show(alex, 2.8, 0, 10, -25, 'smirk')
      d.show(hero, -2.8, 0, 10, 25, 'sparkle')
      alex.pose({ armR: [80, -10] })
      if (c === 0) d.closeUp(alex, { side: 18, tight: 0.95 })
      else d.insert('sign', 'HIS WRIST:\nREBOOTING...', { color: '#2b7de9' })
    } else {
      // Beat 14: "Turns out even fate needs a software update."
      d.walkTo(hero, [-2.8, 13], [-2.8, 7], 'happy', 2.2)
      d.walkTo(alex, [2.8, 13], [2.8, 7], 'happy', 2.2)
      d.talk(hero)
      d.shot('medium', hero, { side: 25 })
      S.tone = 'warm'
    }

    if (place[0] === 0) S.L.step(t)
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
