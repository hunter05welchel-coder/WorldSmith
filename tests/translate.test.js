/* English → Marrow: the translator reads plain English and builds each language's own sentence.
   Run: node tests/translate.test.js */
const fs = require('fs'), path = require('path'), assert = require('assert');
const M = require('../app/src/main/assets/lang.js');
const T = require('../app/src/main/assets/translate.js');
const langs = M.load(fs.readFileSync(path.join(__dirname, '../world/21_languages.md'), 'utf8'));
let n = 0;
const ok = (c, msg) => { assert.ok(c, msg); n++; };

// English, then the gloss each language should get: Tidespeak, Ashtongue, Deepcant, Spore-speech
const CASES = [
  ['I saw the ship at high water.', 'see.PST I ship.DEF high_water.LOC .', 'I.ERG high water.LOC ship see.PST .', 'I see.PST ship water.LOC high SEEN .', 'ship.TOP I see.PST.CHOIR water.LOC high .'],
  ['The fever came from the water.', 'come.PST fever.DEF water.DEF.ABL .', 'fever water.ABL come.PST .', 'fever come.PST water.ABL SEEN .', 'fever come.PST.THING water.ABL .'],
  ['We will help the boat.', 'help.FUT we_incl boat.DEF .', 'we.ERG boat help.FUT .', 'we help.FUT boat .', 'boat.TOP we help.FUT.CHOIR .'],
  ['Do you owe salt to the queen?', 'owe.PRS you salt queen.DEF.ALL Q ?', 'you.ERG queen.ALL salt owe.PRS Q ?', 'you owe.PRS salt queen.ALL Q ?', 'salt.TOP you owe.LIV queen.ALL Q ?'],
  ["Don't dive!", 'dive.IMP.NEG !', 'dive.IMP.NEG !', 'dive.IMP.NEG !', 'dive.NEG.LIV !'],
  ['The smith forged the sword.', 'forge.PST smith.DEF sword.DEF .', 'smith.ERG sword forge.PST .', 'smith forge.PST sword SEEN .', 'sword.TOP smith forge.PST.LIV .'],
  ['Twelve boats came.', 'come.PST boat.PL #12 .', '#12 boat.PL come.PST .', 'boat.PL #12 come.PST SEEN .', 'boat.PL #12 come.PST.THING .'],
  ['Where is the king?', 'where be.PRS king.DEF ?', 'where king be.PRS ?', 'where king be.PRS ?', 'where king be.LIV ?'],
  ['Is the sea deep?', 'be.PRS sea.DEF deep Q ?', 'sea deep be.PRS Q ?', 'sea be.PRS deep Q ?', 'sea be.THING deep Q ?'],
  ['My mother is a healer.', 'be.PRS mother I.GEN healer .', 'I.GEN mother healer be.PRS .', 'mother I.GEN be.PRS healer SEEN .', 'mother I.GEN be.LIV healer .'],
  ['Help me!', 'help.IMP I !', 'I help.IMP !', 'help.IMP I !', 'help.LIV I !'],
  ['I want to learn your language.', 'want.PRS I learn language you.GEN .', 'I you.GEN language learn want.PRS .', 'I want.PRS learn language you.GEN FELT .', 'I want.CHOIR learn language you.GEN .'],
  ['The dead man remembers the old stone.', 'remember.PRS man.DEF dead stone.DEF old .', 'dead man.ERG old stone remember.PRS .', 'man dead remember.PRS stone old SEEN .', 'stone old.TOP man.DEAD remember.DEAD .'],
  ['Hello, my friend.', 'hello , friend I.GEN .', 'hello , I.GEN friend .', 'hello , friend I.GEN .', 'hello , friend I.GEN .'],
  ['Imara gave the coins to Hesper.', 'give.PST Imara coin.DEF.PL Hesper.ALL .', 'Imara.ERG Hesper.ALL coin.PL give.PST .', 'Imara give.PST coin.PL Hesper.ALL SEEN .', 'coin.PL.TOP Imara give.PST.LIV Hesper.ALL .'],
  ['They did not see the stranger in the tunnel.', 'see.PST.NEG they stranger.DEF tunnel.DEF.LOC .', 'they.ERG tunnel.LOC stranger see.PST.NEG .', 'they see.PST.NEG stranger tunnel.LOC SEEN .', 'stranger.TOP they see.PST.NEG.LIV tunnel.LOC .'],
  ['Can you swim?', 'can.PRS you swim Q ?', 'you swim can.PRS Q ?', 'you can.PRS swim Q ?', 'you can.LIV swim Q ?'],
  ['The king is dying.', 'die.PRS king.DEF .', 'king die.PRS .', 'king die.PRS SEEN .', 'king die.LIV .'],
  ['We bought salt and iron with gold.', 'buy.PST we_incl salt and iron gold.INS .', 'we.ERG gold.INS salt and iron buy.PST .', 'we buy.PST salt and iron gold.INS SEEN .', 'salt and iron.TOP we buy.PST.CHOIR gold.INS .'],
  ['Who are you?', 'who be.PRS you ?', 'who you be.PRS ?', 'who you be.PRS ?', 'who you be.LIV ?'],
  ['Three dead men walked into the forest.', 'walk.PST man.PL dead #3 forest.DEF.ALL .', '#3 dead man.PL forest.ALL walk.PST .', 'man.PL dead #3 walk.PST forest.ALL SEEN .', 'man.PL.DEAD #3 walk.PST.DEAD forest.ALL .'],
];
const norm = (L, g) => L.render(g);
CASES.forEach(([en, ...want]) => {
  Object.values(langs).forEach((L, k) => {
    const got = T.fromEnglish(en, L, {});
    ok(norm(L, got) === norm(L, want[k]), `${L.name}: "${en}"\n   got  ${got} → ${L.render(got)}\n   want ${want[k]} → ${L.render(want[k])}`);
  });
});
Object.values(langs).forEach(L => ok(L.warnings.length === 0, L.name + ' had no grammar warnings: ' + L.warnings.join('; ')));

// the samples written in file 21 come out of the translator word for word
ok(langs.tide.render(T.fromEnglish('I saw the ship at high water.', langs.tide)) === 'Iroye au na rahu ke imara.', 'Tidespeak sample');
ok(langs.ash.render(T.fromEnglish('The smith forged the sword.', langs.ash)) === 'Gorokak pashud gorad.', 'Ashtongue sample');

// options: speaking up to rank, how a Deepfolk knows, and which "we"
ok(T.fromEnglish('You will come.', langs.ash, { honor: true }).includes('come.FUT.HON'), 'Ashtongue respect');
ok(T.fromEnglish('The king is dying.', langs.deep, { evidential: 'TOLD' }).includes('TOLD'), 'Deepcant: told');
ok(T.fromEnglish('We will go.', langs.tide, { weIncl: false }).includes(' we '), 'Tidespeak: we without the listener');

// words nobody has said yet are coined, and the sentence still reads back
const before = langs.tide.coined.length;
const g = T.fromEnglish('The ship is in the harbor.', langs.tide);
const said = langs.tide.render(g);
ok(langs.tide.coined.length === before + 1 && langs.tide.render(langs.tide.parse(said)) === said, 'new word coined for "harbor": ' + said);

// and back: a Marrow line is recognized and read
const d = T.detect('Gorokak pashud gorad.', langs);
ok(d.L.id === 'ash' && d.gloss.startsWith('smith.ERG sword forge.PST'), 'reads Ashtongue back: ' + d.gloss);
ok(T.plain('forge.PST') === 'forge (past)', 'plain words for grammar');
console.log('translator: ' + n + ' checks passed');
