// "The Stiff Man" — "In this town, everyone sleeps under their beds."
import { setThree, T, D, cl, Classic, world, indoor, grade, loadMouth, renderShot, loadFonts, box, direct, texturize, life } from '../lib/blocky/index.js'

function makeTallBed() {
  const g = new T.Group()
  // 4 tall legs (height 3.2 studs so plenty of room underneath)
  for (const [x, z] of [[-2.4, -3.4], [2.4, -3.4], [-2.4, 3.4], [2.4, 3.4]]) {
    box(g, 0.4, 3.2, 0.4, '#6b4226', x, 1.6, z)
  }
  // Frame & crisp mattress & blanket
  box(g, 5.4, 0.4, 7.4, '#7d4e2d', 0, 3.3, 0)
  box(g, 5.0, 0.7, 7.0, '#f4f4f0', 0, 3.85, 0)
  box(g, 5.1, 0.5, 4.8, '#2b7de9', 0, 4.0, 1.0)
  box(g, 2.2, 0.4, 1.2, '#ffffff', -1.2, 4.35, -2.5)
  box(g, 2.2, 0.4, 1.2, '#ffffff', 1.2, 4.35, -2.5)
  g.userData.carried = true; texturize(g); return g
}

function makeDog() {
  const g = new T.Group(), c = '#c98543'
  box(g, 1.0, 0.8, 1.8, c, 0, 0.6, 0)
  box(g, 0.8, 0.75, 0.8, c, 0, 1.2, 1.0)
  for (const s of [-1, 1]) box(g, 0.2, 0.35, 0.25, '#8c5627', s * 0.35, 1.45, 0.95)
  g.userData.carried = true; texturize(g); return g
}

function makeTable() {
  const g = new T.Group()
  // Long dining table (width 8, depth 4.2, height 3.0)
  box(g, 8.2, 0.35, 4.4, '#7d4e2d', 0, 3.0, 0)
  for (const [x, z] of [[-3.7, -1.8], [3.7, -1.8], [-3.7, 1.8], [3.7, 1.8]]) {
    box(g, 0.35, 3.0, 0.35, '#5c381f', x, 1.5, z)
  }
  // Tablecloth drape (can be lowered in beats 24+)
  const cloth = new T.Group()
  box(cloth, 8.4, 0.12, 4.6, '#f6f2e8', 0, 3.22, 0)
  box(cloth, 8.4, 2.5, 0.1, '#ebe5d5', 0, 1.95, 2.3)
  box(cloth, 8.4, 2.5, 0.1, '#ebe5d5', 0, 1.95, -2.3)
  g.userData.cloth = cloth
  g.add(cloth)
  g.userData.carried = true; texturize(g); return g
}

function makeCouch() {
  const g = new T.Group()
  box(g, 6.4, 1.1, 2.8, '#3f5c4a', 0, 0.55, 0)
  box(g, 6.4, 1.6, 0.7, '#344c3d', 0, 1.5, -1.05)
  for (const s of [-1, 1]) box(g, 0.65, 1.2, 2.8, '#344c3d', s * 2.9, 1.1, 0)
  g.userData.carried = true; texturize(g); return g
}

export default {
  async create({ THREE, scene }) {
    setThree(THREE); await loadFonts()
    const w = world({ kind: 'suburb', theme: 'sunny', seed: 77 }); scene.add(w.root); scene.fog = w.fog
    const S = { mouth: await loadMouth(), mood: w.mood }

    // Living room at x = 300, Bedroom at x = -300
    S.living = indoor({ kind: 'living', at: [300, 0, 0], seed: 81 }); scene.add(S.living)
    S.bedroom = indoor({ kind: 'bedroom', at: [-300, 0, 0], seed: 85 }); scene.add(S.bedroom)

    // Props in bedroom (-300, 0, 0)
    S.tallBed = makeTallBed(); S.tallBed.position.set(-300, 0, -2.5); scene.add(S.tallBed)
    S.dog = makeDog(); S.dog.position.set(-300, 4.2, -2.2); S.dog.rotation.y = D(20); scene.add(S.dog)

    // Props in living room (300, 0, 0)
    S.table = makeTable(); S.table.position.set(296, 0, -3.5); scene.add(S.table)
    S.couch = makeCouch(); S.couch.position.set(304.5, 0, -3.5); scene.add(S.couch)
    S.rug = box(scene, 5.2, 0.08, 3.4, '#b84a39', 301.5, 0.04, 1.5)
    S.rug.userData.carried = true
    S.bowl = box(scene, 0.9, 0.4, 0.9, '#ffffff', 296, 3.45, -3.5)
    S.bowl.userData.carried = true
    S.slipper = box(scene, 0.85, 0.4, 1.3, '#f2a6b8', 298, 0.2, 0.2)
    S.slipper.userData.carried = true

    const C = (o) => { const c = Classic({ faces: 'ink', ...o }); scene.add(c.root); return c }
    S.kid = C({ name: 'kid', skin: '#e8c09c', top: { kind: 'hoodie', color: '#2b7de9' }, pants: { kind: 'jeans' }, hair: { style: 'swept', color: '#2c1e16' }, scale: 1.04, seed: 10 })
    S.dad = C({ name: 'dad', skin: '#dfba98', top: { kind: 'suit', color: '#2e3a59', tie: '#c0262d' }, pants: { kind: 'plain', color: '#20242e' }, hair: { style: 'swept', color: '#4a3525' }, scale: 0.96, seed: 22 })
    S.mom = C({ name: 'mom', skin: '#f0c9a6', top: { kind: 'tee', color: '#e85a71' }, pants: { kind: 'plain', color: '#2c2936' }, hair: { style: 'long', color: '#5b341e' }, scale: 0.94, seed: 33 })
    S.grandpa = C({ name: 'grandpa', skin: '#e6c4a8', top: { kind: 'plaid', color: '#6c8a6e' }, pants: { kind: 'plain', color: '#3b3733' }, hair: { style: 'swept', color: '#d8dce3' }, scale: 0.92, seed: 44 })
    // The Stiff Man: tall as the door, gray skin/suit, creepy face
    S.stiff = C({ name: 'stiff', skin: '#8d929c', top: { kind: 'suit', color: '#23252b', tie: '#16171b' }, pants: { kind: 'plain', color: '#1b1d22' }, hair: { style: 'none' }, scale: 1.55, seed: 66 })

    S.cast = [S.kid, S.dad, S.mom, S.grandpa, S.stiff]
    S.L = life(w, { people: 5, cars: 0, seed: 77, stage: [[0, 0, 5], [2, 0, 6]] }); scene.add(S.L.root)
    return S
  },

  update(env) {
    const { state: S, globalT: t, index: k } = env
    const d = direct(env, [...S.cast, ...S.L.people])
    const { kid, dad, mom, grandpa, stiff, table, bowl, slipper, rug, dog } = S
    table.userData.cloth.visible = k >= 23
    bowl.visible = k === 10
    slipper.visible = k >= 26 && k <= 29
    dog.visible = k === 6
    let place = [300, 0, 0]
    let mode = 'night'

    const lieUnder = (c, x, y, z, ry = 0, face = 'asleep') => {
      d.show(c, x, y, z, ry, face)
      c.touching = true; c.airborne = true
      c.root.rotation.x = -Math.PI / 2
      c.root.position.y = y + 0.55
    }

    if (k === 0) {
      // 1. "In this town, everyone sleeps under their beds."
      place = [-300, 0, 0]
      lieUnder(kid, -300, 0, -2.5, 0, 'asleep')
      d.cam([-293, 2.2, 4.5], [-300, 1.4, -2.5], 45)
    } else if (k === 1) {
      // 2. "Every night at midnight, the Stiff Man opens every front door in town."
      place = [0, 0, 4]
      const c = d.cut('Stiff')
      if (c === 0) d.insert('clock', '00:00')
      else {
        d.show(stiff, 0, 0, 5, 10, 'creepy')
        stiff.pose({ armL: [4, 0], armR: [4, 0] })
        d.shot('low', stiff, { side: 18 })
      }
    } else if (k === 2) {
      // 3. "He's as tall as the door, his arms hang down to his ankles, and his knees don't bend. Not even a little."
      const c = d.cut('arms', 'knees')
      d.show(stiff, 300, 0, 3.5, 0, 'creepy')
      stiff.pose({ armL: [-8, 0], armR: [-8, 0] })
      if (c === 0) d.shot('low', stiff, { side: 12 })
      else if (c === 1) d.shot('wide', stiff, { side: -20 })
      else d.closeUp(stiff, { side: 10, tight: 0.9 })
    } else if (k === 3) {
      // 4. "So he can never get down low enough to look under anything."
      d.show(stiff, 300, 0, 2.5, 15, 'stare')
      stiff.pose({ head: [20, 0, 0], armL: [-5, 0], armR: [-5, 0] })
      d.shot('low', stiff, { side: 25 })
    } else if (k === 4) {
      // 5. "But anyone he sees sleeping—on a bed, a couch, or the floor—he picks up and carries away."
      const c = d.cut('picks')
      d.show(stiff, 300, 0, 2.5, -10, 'creepy')
      if (c === 0) d.shot('medium', stiff, { side: 15 })
      else { stiff.pose({ armL: [75, 0], armR: [75, 0] }); d.closeUp(stiff, { side: -15, tight: 0.95 }) }
    } else if (k === 5) {
      // 6. "Beds here stand on tall legs, and the furniture store sells them by how much room is underneath."
      place = [-300, 0, 0]; mode = 'day'
      lieUnder(kid, -300, 0, -2.5, 0, 'happy')
      d.cam([-294, 2.0, 5.0], [-300, 2.0, -2.5], 48)
    } else if (k === 6) {
      // 7. "Every bed in town is perfectly made, because nobody has ever slept in one. And the dogs sleep on top. He doesn't take dogs."
      place = [-300, 0, 0]; mode = 'day'
      d.show(kid, -304.5, 0, 2.5, 25, 'smile')
      d.talk(kid)
      d.cam([-293, 5.2, 6.5], [-300, 3.6, -2.2], 48)
    } else if (k === 7) {
      // 8. "I'm 12, and I'm already taller than my dad."
      place = [0, 0, 4]; mode = 'day'
      d.show(kid, -2.5, 0, 4, 15, 'smirk')
      d.show(dad, 2.5, 0, 4, -15, 'nervous')
      d.pop(kid); d.gest(kid)
      d.shot('two', kid, { with: dad, side: 0 })
    } else if (k === 8) {
      // 9. "Last summer, I grew so fast that my feet stuck out from under my bed, and if the Stiff Man sees one foot, he pulls you out by it."
      place = [-300, 0, 0]
      lieUnder(kid, -300, 0, -0.5, 0, 'shocked')
      d.cam([-294, 1.8, 5.5], [-300, 1.0, 0.5], 45)
    } else if (k === 9) {
      // 10. "So now I sleep under the dining table. It's the longest thing in our house."
      lieUnder(kid, 296, 0, -3.5, 90, 'content')
      d.cam([301, 2.0, 3.5], [296, 1.4, -3.5], 46)
    } else if (k === 10) {
      // 11. "Every morning, Mom sets the cereal bowls down right above my face."
      mode = 'day'
      lieUnder(kid, 296, 0, -3.5, 90, 'happy')
      d.show(mom, 296, 0, -0.5, 180, 'smile')
      mom.touching = true
      mom.pose({ armR: [65, 0] })
      d.cam([302, 3.6, 4.0], [296, 2.2, -3.0], 46)
    } else if (k === 11) {
      // 12. "Grandpa lives with us, and he can fall asleep anywhere: in his soup, at the bank, standing up."
      mode = 'day'
      d.show(grandpa, 300, 0, 2.5, 10, 'asleep')
      grandpa.pose({ head: [25, 0, 10] })
      d.closeUp(grandpa, { side: 18, tight: 0.95 })
    } else if (k === 12) {
      // 13. "Every night at 11, Dad walks him upstairs and slides him under his bed, like a pizza into an oven."
      place = [-300, 0, 0]
      lieUnder(grandpa, -300, 0, -2.5, 0, 'asleep')
      d.show(dad, -304.5, 0, 1.5, 30, 'stern')
      d.cam([-293, 3.0, 5.5], [-300, 1.8, -1.5], 48)
    } else if (k === 13) {
      // 14. "Until last Friday, when Mom and Dad went to a wedding in the city, and I was in charge."
      d.show(dad, 297.5, 0, 2.5, 15, 'happy')
      d.show(mom, 302.5, 0, 2.5, -15, 'happy')
      mom.pose({ armR: [120, 10] })
      d.shot('two', dad, { with: mom, side: 0 })
    } else if (k === 14) {
      // 15. "Under the bed by 11, Dad said. Both of you."
      d.show(dad, 300, 0, 2.5, 0, 'angry')
      dad.pose({ armR: [85, 0] })
      d.talk(dad); d.gest(dad)
      d.closeUp(dad, { side: 12, tight: 0.95 })
    } else if (k === 15) {
      // 16. "At 10, Grandpa dropped onto the couch to watch the game. 5 minutes, he said."
      d.show(grandpa, 304.5, 0.8, -3.5, 0, 'happy')
      grandpa.touching = true; grandpa.airborne = true
      d.talk(grandpa)
      d.cam([300, 3.8, 3.5], [304.5, 2.5, -3.5], 45)
    } else if (k === 16) {
      // 17. "By 10 past 10, he was snoring."
      d.show(grandpa, 304.5, 0.8, -3.5, 0, 'asleep')
      grandpa.touching = true; grandpa.airborne = true
      grandpa.pose({ head: [-15, 0, 12] })
      d.closeUp(grandpa, { side: 15, tight: 0.9 })
    } else if (k === 17) {
      // 18. "I shook his arm. I yelled in his ear. I dropped an ice cube down his shirt."
      const c = d.cut('yelled', 'ice')
      d.show(grandpa, 304.5, 0.8, -3.5, 0, 'asleep')
      grandpa.touching = true; grandpa.airborne = true
      d.show(kid, 300.5, 0, -2.5, 75, c === 1 ? 'angry' : 'nervous')
      kid.touching = true
      kid.pose({ armR: [95, 0] })
      if (c === 0) d.shot('medium', kid, { side: -20 })
      else if (c === 1) { d.talk(kid); d.closeUp(kid, { side: 15, tight: 0.95 }) }
      else d.closeUp(grandpa, { side: -15, tight: 0.9 })
    } else if (k === 18) {
      // 19. "He just smiled and kept snoring, and there was no way I could carry him up the stairs."
      d.show(grandpa, 304.5, 0.8, -3.5, 0, 'happy')
      grandpa.touching = true; grandpa.airborne = true
      d.show(kid, 300, 0, 2.5, 0, 'nervous')
      d.talk(kid)
      d.closeUp(kid, { side: 15, tight: 0.95 })
    } else if (k === 19) {
      // 20. "Then the clock in the hall started to ring. 12."
      d.insert('clock', '12:00')
      d.shake('12', 0.5, 0.4)
    } else if (k === 20) {
      // 21. "The front door opened by itself. Step. Step. Slow, heavy steps, like someone walking on stilts."
      const c = d.cut('Step', ['Step', 2])
      d.show(stiff, 300, 0, 4 - c * 0.8, 0, 'creepy')
      stiff.pose({ armL: [-6, 0], armR: [-6, 0] })
      d.shake('Step', 0.45, 0.25)
      d.shot('low', stiff, { side: 15 })
    } else if (k === 21) {
      // 22. "I rolled Grandpa off the couch and onto the rug. He didn't even wake up."
      lieUnder(grandpa, 301.5, 0, 1.5, 90, 'asleep')
      d.show(kid, 297.5, 0, 2.5, 65, 'nervous')
      d.shot('medium', kid, { side: -20 })
    } else if (k === 22) {
      // 23. "I grabbed one corner of the rug and pulled him across the floor like a sled. Into the dining room. Under the table."
      const p = cl(d.u / 2.5)
      const gx = 301.5 - p * 5.5, gz = 1.5 - p * 5.0
      lieUnder(grandpa, gx, 0, gz, 90, 'asleep')
      rug.position.set(gx, 0.04, gz)
      d.show(kid, gx - 3.2, 0, gz + 0.5, 90, 'nervous')
      kid.touching = true
      d.cam([303, 3.2, 5.5], [gx - 1, 1.2, gz], 48)
    } else if (k === 23) {
      // 24. "I dropped the tablecloth just as two long gray legs came through the doorway."
      lieUnder(grandpa, 296, 0, -3.5, 90, 'asleep')
      d.show(stiff, 302.5, 0, 4.5, -25, 'creepy')
      d.shot('low', stiff, { side: 12 })
    } else if (k === 24) {
      // 25. "Below the tablecloth, I could see his feet. Gray, bare, and very still."
      d.show(stiff, 301.5, 0, 3.5, -25, 'stare')
      d.cam([296, 0.8, -2.5], [301.5, 0.5, 3.5], 40)
      d.allowEmpty()
    } else if (k === 25) {
      // 26. "He checked the couch. Empty. He turned toward the table."
      const c = d.cut('turned')
      d.show(stiff, 302, 0, 1.5, c === 0 ? 35 : -65, 'stare')
      d.shot('medium', stiff, { side: 20 })
    } else if (k === 26) {
      // 27. "Grandpa's foot was sticking out from under the tablecloth. A long gray hand reached down for it."
      lieUnder(grandpa, 297.2, 0, -3.5, 90, 'asleep')
      d.show(stiff, 301.5, 0, -1.5, -65, 'creepy')
      stiff.pose({ torso: [12, 0, 0], armR: [55, 0] })
      d.cam([299, 2.2, 4.5], [299.5, 1.2, -2.5], 45)
    } else if (k === 27) {
      // 28. "I grabbed Grandpa's leg and yanked it in. The fingers caught only his slipper."
      lieUnder(grandpa, 295.5, 0, -3.5, 90, 'asleep')
      d.show(stiff, 301.5, 0, -1.5, -65, 'shocked')
      stiff.pose({ armR: [75, 0] })
      slipper.position.set(299.5, 1.6, -2.2)
      d.shake('yanked', 0.4, 0.3)
      d.shot('medium', stiff, { side: 20 })
    } else if (k === 28) {
      // 29. "The Stiff Man stood there, holding one fuzzy slipper. His knees creaked. He tried to bend, and he couldn't."
      d.show(stiff, 301.5, 0, -1.5, -45, 'angry')
      stiff.pose({ armR: [80, 0] })
      slipper.position.set(300.2, 2.2, -0.5)
      d.shake('creaked', 0.3, 0.3)
      d.closeUp(stiff, { side: 15, tight: 0.95 })
    } else if (k === 29) {
      // 30. "He kept staring at the table. Then he turned and walked out the way he came, still holding the slipper. Step. Step."
      const c = d.cut('turned', 'Step')
      d.show(stiff, 301.5 + c * 1.2, 0, -1.5 + c * 2.2, c === 0 ? -45 : 165, 'stare')
      slipper.position.set(301.5 + c * 1.2, 1.6, -1.5 + c * 2.2)
      d.shake('Step', 0.35, 0.25)
      d.shot('wide', stiff, { side: 25 })
    } else {
      // 31. "Grandpa opened one eye. Who won?"
      lieUnder(grandpa, 296, 0, -3.5, 90, 'wink')
      lieUnder(kid, 296, 0, -1.5, 90, 'laugh')
      d.talk(grandpa)
      d.cam([299.5, 1.6, 2.5], [296, 1.0, -2.5], 42)
    }

    if (place[0] === 0 && place[2] >= 0) S.L.step(t)
    S.mood(mode, place)
    d.done()
  },

  render({ renderer, scene, camera, state }) {
    renderer.toneMapping = T.NoToneMapping
    renderShot(renderer, scene, camera, { dof: state.dof })
  },

  overlay(env) {
    grade(env.ctx, env.W, env.H, { look: env.state.tone ?? 'none' })
  },
}
