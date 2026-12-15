// One symbol per sixteenth. Letters are semitones from the root (A);
// a lower-case letter raises the note an octave. A dash sustains, a dot rests.
// Pulse, triangle and noise voices are rendered locally in chip.js.
const scores=[
  // Close Eyes
  [96,53,'phonk',
    'D-D..aHH.D.K..HH A-A...HH.B.I.AHH H.H...KK.H.H..KK .HHH.HKK.HHA.HKK',
    'A--.A...A--.A.A. H--.H...H--.H... D--.D...D--.D.D. D---D...D--.D...'],
  // Murder In My Mind
  [120,50,'phonk',
    'a.a..a.IHH.IHHI. H-H.a..IHH.IHHII I-I.a..IHH.IHHI. H-H.a..IHH.IHHIK',
    'A.A...A.A.A...A. A.A...A.A.A...A. A.A...A.A.A...A. D.D...B.A.A...A.'],
  // Midnight City
  [105,55,'neon',
    'E---.HJJH-H-L--- E--.L--H-J--L-J- J--.L-H-H-c-J-L- H-J--H--J-J-H---',
    'A--.Aa..A--.Aa.. E--.Ee..E--.Ee.. J--.Jj..J--.Jj.. H--.Hh..H--.Hh..',
    'A-H-L-H-A-H-L-H- E-H-L-H-E-H-L-H- J-a-e-a-J-a-e-a- H-L-c-L-H-L-c-L-'],
  // Nightcall
  [91,57,'neon',
    'A-H-a-d-a-H-D-H- K-f-k-c-k-f-C-f- I-d-i-a-i-d-A-d- F-a-f-i-f-a-I-a-',
    'A---A-A-A---A-A- K---K-K-K---K-K- I---I-I-I---I-I- F---F-F-F---F-F-'],
  // Around the World
  [121,52,'disco',
    'h-f-d-c-a---.a.. h-f-d-c-a---.a.. h-f-d-c-a---.a.. h-f-d-c-a-------',
    'A.a.A.a.K..H.I.. F.f.F.f.E.F.H... A.a.A.a.K..H.I.. F.f.F.f.E.F.H.K.',
    '..H...L...H...L. ..I...a...H...L. ..H...L...H...L. ..I...a...H...L.'],
  // D.A.N.C.E.
  [113,57,'disco',
    'a.a.c-c-e...c-a- H-H.J.J-H...E-G- a-a.c.c-e-e.g-e- c-a.H-J-H...E---',
    'D..D..d...D.H... A..A..a...A.E... F..F..f...F.a... H..H..h...H.L...'],
  // METAMORPHOSIS
  [87,58,'phonk',
    'a--.h.h-h--.a--. a...h.h-h--..... a--.h.h-h--.a--. a...h.g-f-e-d-c-',
    'D--.D.D.D--.D.A. A...A--.A..A..A. D--.D.D.D--.D.A. A...A--.A..A..C.',
    'E.D.E..J.E.J.E.. E...C...C..C..D. E.D.E..J.E.J.E.. E...C...C..C..D.'],
  // NEON BLADE
  [190,55,'rush',
    'a.a..a.d.h..a.d. a.a..a.d.h..a.d. a.a..a.d.h..a.d. a.a..a.d.c..d.c. H.a..a.d.h..a.d. a.a..a.d.h..a.d. a.a..a.d.h..a.d. a.a..a.d.c..I.H.',
    'A...A..A..A.A... A...A..A..A.A... I...I..I..I.I... H...H..H..H.H...'],
  // Glory Box
  [120,51,'dust',
    'J---H--.a---J--- H---F---H------- D---F--.H---F--- E---D---A-------',
    'a-------a------- L-------L------- K-------K------- J-------J-------',
    'D-------H------- D-------H------- D-------H------- D-------H-------'],
  // Teardrop
  [77,57,'dust',
    'a---H--.e-H-a-H- K---F--.c-F-K-F- F---a--.e-a-f-a- a---H--.e-H-a-H-',
    'A---.A..A---.A.. K---.K..K---.K.. F---.F..F---.F.. A---.A..A---.A..',
    '..E...H...E...H. ..C...F...C...F. ..J...a...J...a. ..E...H...E...H.'],
  // Clint Eastwood
  [84,51,'dust',
    'a---.H..a--.H... a---.H..a--.K-H- a---.H..a--.H... a--.K-H-I-H-F-D-',
    'A...A--.A...A.H. A...A--.A...A.H. A...A--.A...A.H. A...A--.A...A.H.',
    '...D..H....D..H. ...D..H....D..H.'],
  // MONTAGEM
  [126,58,'baile',
    'J--.J.J..J.A.J.. J--.J.J..J.F.C.. J--.J.J..J.A.J.. J--.H.F..D.C.A..',
    'A..A..A...A..A.. A..A..A...A..A.. A..A..A...A..A.. A..A..A.H.A..A..'],
  // Seven Nation Army
  [121,52,'rock',
    'a-----a-d--a---K ----I-------H--- a-----a-d--a---K ----I---K-I-H---',
    'a-----a-d--a---K ----I-------H--- a-----a-d--a---K ----I---K-I-H---'],
  // Sweet Dreams
  [126,60,'neon',
    'A.a.A.a.H.a.D.a. I.i.I.i.H.h.H.h. A.a.A.a.H.a.D.a. I.i.I.i.H.h.H.h.',
    'A---A---A---A--- I---I---H---H---',
    'D---.D--F-D-C--- A--.C---D------- D---.D--F-D-C--- A--.C---D---H---'],
  // Disaster
  [117.5,54,'phonk',
    'a--.H.a.b-a..H.a G-F-G-I-G.F-E.HH F.E-F.H-F-H-E.HH E-H-F-H-F-F-H-H-',
    'A.A...A.A--.A... A.A...A.A--.A... F.F...F.F--.F... H.H...H.H--.H...'],
  // Enjoy the Silence
  [113,60,'neon',
    'D---C---D---C-A- K---A---K---H--- I---K---a---K-I- H---F-D-C---A---',
    'A.A.A.a.A.A.A.a. D.D.D.d.D.D.D.d. I.I.I.i.I.I.I.i. I.I.I.i.I.I.I.i.',
    '..H.D...H.D...H. ..K.H...K.H...K. ..D.A...D.A...D. ..D.A...D.A...D.']
];

export const records=[
  {name:"DVRST · Close Eyes",year:2021,score:scores[0]},
  {name:"Kordhell · Murder In My Mind",year:2022,score:scores[1]},
  {name:"M83 · Midnight City",year:2011,score:scores[2]},
  {name:"Kavinsky · Nightcall",year:2010,score:scores[3]},
  {name:"Daft Punk · Around the World",year:1997,score:scores[4]},
  {name:"Justice · D.A.N.C.E",year:2007,score:scores[5]},
  {name:"INTERWORLD · METAMORPHOSIS",year:2021,score:scores[6]},
  {name:"MoonDeity · NEON BLADE",year:2022,score:scores[7]},
  {name:"Portishead · Glory Box",year:1994,score:scores[8]},
  {name:"Massive Attack · Teardrop",year:1998,score:scores[9]},
  {name:"Gorillaz · Clint Eastwood",year:2001,score:scores[10]},
  {name:"S3BZS, Q Park & 6YNTHMANE · MONTAGEM - PR DANÇA FUNK",year:2023,score:scores[11]},
  {name:"The White Stripes · Seven Nation Army",year:2003,score:scores[12]},
  {name:"Eurythmics · Sweet Dreams (Are Made of This)",year:1983,score:scores[13]},
  {name:"KSLV Noh · Disaster",year:2020,score:scores[14]},
  {name:"Depeche Mode · Enjoy the Silence",year:1990,score:scores[15]},
];
