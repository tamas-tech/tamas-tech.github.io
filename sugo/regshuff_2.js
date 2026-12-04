lepessoronkov = 1;
strinit = "A <div style='border:1px solid;margin:5px 0;padding:3px 10px;font-family: Katex_Math;'>reg<sub><span style='font-size:larger;'>⧢</span></sub>(&part;<sup style='vertical-align: 8px;'>m</sup><sub style='  margin-left: -10px;'>n</sub>(x<sup>b</sup>)) = <span class='block' style='margin-left:7px;margin-right: -10px;transform: scale(1.7);'>∑</span> <sub style='vertical-align:-1.6em;margin-left:-1.7em;'>0&leq;j&leq;b-1</sub>(-1)<sup>j</sup><span class='block' style='margin-left: 8px;transform: scale(1.7);'>∑</span><sub style='vertical-align:-1.6em;margin-left:-2em;'>0&leq;k&leq;j</sub> <span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'> <table class='tort' style='border-collapse: collapse;margin: 0 3px;'> <tr> <td style='border-bottom:1px solid;'>1</td> </tr> <tr> <td>k!</td> </tr> </table> </span>&part;<sup>k</sup>(&part;<sup style='vertical-align: 8px;'>m</sup><sub style='  margin-left: -10px;'>n</sub>(x<sup>b-k</sup>)&bullet;x<sup>j-k</sup></div> képletet fogjuk ellenőrizni n = 1; m = 3; b = 4 paraméterekkel. A számítás két fázisból fog állni. Az I. fázisban a tárba beviszünk öt Ihara-Kaneko deriváltat (néhányat többször is), majd a második fázisban a tár néhány elemét az alapderiváltjával átírjuk, és a végéhez fűzzük x valamelyik hatványát.";

lepesObj = {
    "1": { "id": "tglopts", "txt": "Megnyitjuk a <i>Beállítások</i> panelt..." },
    "2": { "id": "xymonom", "txt": "Az <label>xxxyy→x<sup>3</sup>y<sup>2</sup></label><input type='checkbox' name='xymonom' shtuffleWans();' style='height: 20px; width: 20px; vertical-align: middle; margin-right: 10px; filter: none;' class=''> jelölőnégyzetet kipipáljuk..." },
    "3": { "id": "selectdiff", "txt": "A deriválást a ∂ₙ (IK) Ihara-Kaneko deriváltra állítjuk, n = 1 alapértékkel...", "param": "dn" },
    "4": { "id": "tglopts", "txt": "Bezárjuk a <i>Beállítások</i> panelt..." },
    "5": { "id": "w1", "txt": "A w<sub>1</sub> szó értékét <i>x4</i>-re állítjuk...", "param": "x4" },
    "6": { "id": "w2", "txt": "A w<sub>2</sub> szó értékének pedig az  <i>üres</i> szót választjuk...", "param": "" },
    "7": { "id": "dw1fok", "txt": "A derivált fokát <i>3</i>-ra növeljük...", "param": "3" },
    "8": { "id": "nstore", "txt": "A tár méretét <i>11</i>-re állítjuk...", "param": "11" },
    "9": { "id": "setsign", "txt": "A baloldali <span style='font-family: Katex_Math;'>reg<sub><span style='font-size:larger;'>⧢</span></sub>(&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>4</sup>))</span> shuffle regularizáltat ellentétes előjellel szeretnénk a tárba vinni..." },
    "10": {
        "id": {
            "name": "#detTable tr td",
            "indx": 0,
            "hl": "#detTable"
        },
        "txt": "Megnyitjuk a kimenet helyi menüjét..."
    },
    "11": { "id": "shouthregbtn", "txt": "A kimenet  helyi menüjében kiszámítjuk a balolldali <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>4</sup>)</span> derivált shuffle regularizáltját  &rightarrow; <span style='font-family: Katex_Math;'>reg<sub><span style='font-size:larger;'>⧢</span></sub>(&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>4</sup>))</span> &nbsp;...", "postscroll": "#shouth" },
    "12": { "id": "storeinbtn", "txt": "A kiszámított shuffle regularizáltat bevisszük a tárba..." },
    "13": { "id": "setsign", "txt": "A jobboldali összeget már nem ellentétes előjellel szeretnénk tárolni..." },
    "14": { "id": "storeinbtn", "txt": "A <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>4</sup>)</span> deriváltat 1-szer bevisszük a tárba...", "postscroll": "#shouth" },
    "15": { "id": "w1", "txt": "A w<sub>1</sub> szót <i>x3</i> értékre állítjuk...", "param": "x3" },
    "16": { "id": "woutcoeff", "txt": "A <span style='font-family: Katex_Math;'>A &part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>3</sup>)</span> deriváltat <i>ellentétes előjellel</i> szeretnénk <i>kétszer</i> a tárba vinni...", "param": "-1" },
    "17": { "id": "storeinbtn", "txt": "A <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>3</sup>)</span> derivált első bevitele a tárba...." },
    "18": { "id": "storeinbtn", "txt": "A <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>3</sup>)</span> derivált második bevitele a tárba...." },
    "19": { "id": "w1", "txt": "A w<sub>1</sub> szót <i>x2</i> értékre állítjuk...", "param": "x2" },
    "20": { "id": "woutcoeff", "txt": "A <span style='font-family: Katex_Math;'>A &part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>)</span> deriváltat <i>nem</i> ellentétes előjellel szeretnénk <i>háromszor</i> a tárba vinni...", "param": "1" },
    "21": { "id": "storeinbtn", "txt": "A <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>)</span> derivált első bevitele a tárba..." },
    "22": { "id": "storeinbtn", "txt": "A <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>)</span> derivált második bevitele a tárba..." },
    "23": { "id": "storeinbtn", "txt": "A <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>)</span> derivált harmadik bevitele a tárba..." },
    "24": { "id": "w1", "txt": "A w<sub>1</sub> szót <i>x</i> értékre állítjuk...", "param": "x" },
    "25": { "id": "woutcoeff", "txt": "A <span style='font-family: Katex_Math;'>A &part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x)</span> deriváltat pedig megint <i>ellentétes előjellel</i> szeretnénk <i>négyszer</i> a tárba vinni...", "param": "-1" },
    "26": { "id": "storeinbtn", "txt": "A <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x)</span> derivált első bevitele a tárba..." },
    "27": { "id": "storeinbtn", "txt": "A <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x)</span> derivált második bevitele a tárba..." },
    "28": { "id": "storeinbtn", "txt": "A <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x)</span> derivált harmadik bevitele a tárba..." },
    "29": { "id": "storeinbtn", "txt": "Végül a <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x)</span> derivált negyedik bevitele a tárba. A tár ezzel meg is telt." },
    "30": { "id": "woutcoeff", "txt": "A kimenet -1-gyel való szorzását visszaállítjuk 1-re, nehogy véletlenül igy felejtsük.  <b style='color:#59ff54;'>VÉGE AZ I. FÁZISNAK...", "param": "1" },

    "31": { "id": "tglopts", "txt": "<b style='color:#59ff54;'>A II. fázisban</b> a tárban lévő három elem alapderiválját kell vennünk, ezért ismét megnyitjuk a <i>Beállítások</i> panelt..." },
    "32": { "id": "selectdiff", "txt": "Deriváltnak a ∂  alapderiváltat választjuk...", "param": "mienk" },
    "33": { "id": "tglopts", "txt": "Bezárjuk a <i>Beállítások</i> panelt..." },
    "34": { "id": "dw1fok", "txt": "A derivált fokát <i>0</i>-ra állítjuk...", "param": "0" },
    "35": { "id": "dw1fakt", "txt": "A deriváltakat  a fokszámuk faktoriálisával osztva kell számítani..." },
    "36": { "id": "storetglbtn", "txt": "Kinyitjuk a <i>tárat</i>..." },

    // deriválás nélkül
    "37": {
        "id": {
            "name": "input.tarcheckbox",
            "indx": 2,
            "hl": undefined
        },
        "txt": "Kipipáljuk a tár harmadik elemét, mert ezt szeretnénk átírni: <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>3</sup>) &rightarrow; -&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x<sup>3</sup>)&bullet;x</span> &nbsp;..."
    },
    "38": {
        "id": {
            "name": "button.store2w1",
            "indx": 2,
            "hl": undefined
        },
        "txt": "A w<sub>1</sub> beviteli mező értékét a tár harmadik elemére állítjuk a <button>w1</button> gombra kattintva... (w<sub>1</sub> = tar3 lesz.)"
    },
    "39": { "id": "w2", "txt": "A w<sub>2</sub> szót <i>x</i> értékre állítjuk...", "param": "x" },
    "40": { "id": "storeinbtn", "txt": "A kiszámított <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x<sup>3</sup>)&bullet;x</span> kifejezéssel átírjuk a tár harmadik értékét..." },

    // 1 deriválással

    "41": {
        "id": {
            "name": "input.tarcheckbox",
            "indx": 3,
            "hl": undefined
        },
        "txt": "Kipipáljuk a tár negyedik elemét, mert ezt szeretnénk átírni: <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>3</sup>) &rightarrow; <span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'><table class='tort' style='border-collapse: collapse;margin: 0 3px;'><tr><td style='border-bottom:1px solid;'>1</td></tr><tr><td>1!</td></tr></table></span>(-&part;<sup>1</sup>(&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x<sup>3</sup>))</span> &nbsp;..."
    },
    "42": {
        "id": {
            "name": "button.store2w1",
            "indx": 3,
            "hl": undefined
        },
        "txt": "A w<sub>1</sub> beviteli mező értékét a tár negyedik elemére állítjuk a <button>w1</button> gombra kattintva... (w<sub>1</sub> = tar4 lesz.)"
    },
    "43": { "id": "w2", "txt": "A w<sub>2</sub> szó hatványát 1-gyel csökkentve az <i>üres</i> értékre állítjuk...", "param": "" },
    "44": { "id": "dw1fok", "txt": "Míg a derivált fokát <i>1</i>-re növeljük...", "param": "1" },
    "45": { "id": "storeinbtn", "txt": "A kiszámított <span style='font-family: Katex_Math;'><span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'> <table class='tort' style='border-collapse: collapse;margin: 0 3px;'><tr><td style='border-bottom:1px solid;'>1</td></tr><tr><td>1!</td></tr></table> </span>(-&part;<sup>1</sup>(&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x<sup>3</sup>))</span> kifejezéssel átírjuk a tár negyedik értékét..." },

    // deriválás nélkül
    "46": {
        "id": {
            "name": "input.tarcheckbox",
            "indx": 4,
            "hl": undefined
        },
        "txt": "Kipipáljuk a tár ötödik elemét, mert ezt szeretnénk átírni: <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>) &rightarrow; &part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x<sup>2</sup>)&bullet;x<sup>2</sup></span> &nbsp;..."
    },
    "47": {
        "id": {
            "name": "button.store2w1",
            "indx": 4,
            "hl": undefined
        },
        "txt": "A w<sub>1</sub> beviteli mező értékét a tár ötödik elemére állítjuk a <button>w1</button> gombra kattintva... (w<sub>1</sub> = tar5 lesz.)"
    },
    "48": { "id": "w2", "txt": "A w<sub>2</sub> szót <i>x2</i> értékre állítjuk...", "param": "x2" },
    "49": { "id": "dw1fok", "txt": "Míg a derivált fokát <i>0</i>-ra csökkentjük...", "param": "0" },
    "50": { "id": "storeinbtn", "txt": "A kiszámított <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x<sup>3</sup>)&bullet;x<sup>2</sup></span> kifejezéssel átírjuk a tár ötödik értékét..." },

    // 1 deriválással

    "51": {
        "id": {
            "name": "input.tarcheckbox",
            "indx": 5,
            "hl": undefined
        },
        "txt": "Kipipáljuk a tár hatodik elemét, mert ezt szeretnénk átírni: <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>) &rightarrow; <span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'><table class='tort' style='border-collapse: collapse;margin: 0 3px;'><tr><td style='border-bottom:1px solid;'>1</td></tr><tr><td>1!</td></tr></table></span>(&part;<sup>1</sup>(&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x<sup>2</sup>))&bullet;x</span> &nbsp;..."
    },
    "52": {
        "id": {
            "name": "button.store2w1",
            "indx": 5,
            "hl": undefined
        },
        "txt": "A w<sub>1</sub> beviteli mező értékét a tár hatoik elemére állítjuk a <button>w1</button> gombra kattintva... (w<sub>1</sub> = tar6 lesz.)"
    },
    "53": { "id": "w2", "txt": "A w<sub>2</sub> szó hatványát 1-gyel csökkentve az <i>x</i> értékre állítjuk...", "param": "x" },
    "54": { "id": "dw1fok", "txt": "Míg a derivált fokát <i>1</i>-re növeljük...", "param": "1" },
    "55": { "id": "storeinbtn", "txt": "A kiszámított <span style='font-family: Katex_Math;'><span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'> <table class='tort' style='border-collapse: collapse;margin: 0 3px;'><tr><td style='border-bottom:1px solid;'>1</td></tr><tr><td>1!</td></tr></table> </span>(&part;<sup>1</sup>(&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x<sup>2</sup>))&bullet;x</span> kifejezéssel átírjuk a tár hatodik értékét..." },

    // 2 deriválással

    "56": {
        "id": {
            "name": "input.tarcheckbox",
            "indx": 6,
            "hl": undefined
        },
        "txt": "Kipipáljuk a tár hetedik elemét, mert ezt szeretnénk átírni: <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>) &rightarrow; <span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'><table class='tort' style='border-collapse: collapse;margin: 0 3px;'><tr><td style='border-bottom:1px solid;'>1</td></tr><tr><td>2!</td></tr></table></span>(&part;<sup>2</sup>(&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x<sup>2</sup>))</span> &nbsp;..."
    },
    "57": {
        "id": {
            "name": "button.store2w1",
            "indx": 6,
            "hl": undefined
        },
        "txt": "A w<sub>1</sub> beviteli mező értékét a tár heteik elemére állítjuk a <button>w1</button> gombra kattintva... (w<sub>1</sub> = tar7 lesz.)"
    },
    "58": { "id": "w2", "txt": "A w<sub>2</sub> szó hatványát 1-gyel csökkentve az <i>üres</i> értékre állítjuk...", "param": "" },
    "59": { "id": "dw1fok", "txt": "Míg a derivált fokát <i>2</i>-re növeljük...", "param": "2" },
    "60": { "id": "storeinbtn", "txt": "A kiszámított <span style='font-family: Katex_Math;'><span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'> <table class='tort' style='border-collapse: collapse;margin: 0 3px;'><tr><td style='border-bottom:1px solid;'>1</td></tr><tr><td>2!</td></tr></table> </span>(&part;<sup>2</sup>(&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x<sup>2</sup>))</span> kifejezéssel átírjuk a tár hetedik értékét..." },

    // deriválás nélkül
    "61": {
        "id": {
            "name": "input.tarcheckbox",
            "indx": 7,
            "hl": undefined
        },
        "txt": "Kipipáljuk a tár nyolcadikik elemét, mert ezt szeretnénk átírni: <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x) &rightarrow; -&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x)&bullet;x<sup>3</sup></span> &nbsp;..."
    },
    "62": {
        "id": {
            "name": "button.store2w1",
            "indx": 7,
            "hl": undefined
        },
        "txt": "A w<sub>1</sub> beviteli mező értékét a tár nyolcaik elemére állítjuk a <button>w1</button> gombra kattintva... (w<sub>1</sub> = tar8 lesz.)"
    },
    "63": { "id": "w2", "txt": "A w<sub>2</sub> szót <i>x3</i> értékre állítjuk...", "param": "x3" },
    "64": { "id": "dw1fok", "txt": "Míg a derivált fokát <i>0</i>-ra csökkentjük...", "param": "0" },
    "65": { "id": "storeinbtn", "txt": "A kiszámított <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x)&bullet;x<sup>3</sup></span> kifejezéssel átírjuk a tár nyolcadik értékét..." },

    // 1 deriválással

    "66": {
        "id": {
            "name": "input.tarcheckbox",
            "indx": 8,
            "hl": undefined
        },
        "txt": "Kipipáljuk a tár kilenceik elemét, mert ezt szeretnénk átírni: <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x) &rightarrow; <span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'><table class='tort' style='border-collapse: collapse;margin: 0 3px;'><tr><td style='border-bottom:1px solid;'>1</td></tr><tr><td>1!</td></tr></table></span>(-&part;<sup>1</sup>(&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x<))&bullet;x<sup>2</sup></span> &nbsp;..."
    },
    "67": {
        "id": {
            "name": "button.store2w1",
            "indx": 8,
            "hl": undefined
        },
        "txt": "A w<sub>1</sub> beviteli mező értékét a tár kilenceik elemére állítjuk a <button>w1</button> gombra kattintva... (w<sub>1</sub> = tar9 lesz.)"
    },
    "68": { "id": "w2", "txt": "A w<sub>2</sub> szó hatványát 1-gyel csökkentve az <i>x2</i> értékre állítjuk...", "param": "x2" },
    "69": { "id": "dw1fok", "txt": "Míg a derivált fokát <i>1</i>-re növeljük...", "param": "1" },
    "70": { "id": "storeinbtn", "txt": "A kiszámított <span style='font-family: Katex_Math;'><span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'> <table class='tort' style='border-collapse: collapse;margin: 0 3px;'><tr><td style='border-bottom:1px solid;'>1</td></tr><tr><td>1!</td></tr></table> </span>(-&part;<sup>1</sup>(&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x))&bullet;x<sup>2</sup></span> kifejezéssel átírjuk a tár kilencedik értékét..." },

    // 2 deriválással

    "71": {
        "id": {
            "name": "input.tarcheckbox",
            "indx": 9,
            "hl": undefined
        },
        "txt": "Kipipáljuk a tár tizedik elemét, mert ezt szeretnénk átírni: <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x) &rightarrow; <span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'><table class='tort' style='border-collapse: collapse;margin: 0 3px;'><tr><td style='border-bottom:1px solid;'>1</td></tr><tr><td>2!</td></tr></table></span>(-&part;<sup>2</sup>(&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x))&bullet;x</span> &nbsp;..."
    },
    "72": {
        "id": {
            "name": "button.store2w1",
            "indx": 9,
            "hl": undefined
        },
        "txt": "A w<sub>1</sub> beviteli mező értékét a tár tizeik elemére állítjuk a <button>w1</button> gombra kattintva... (w<sub>1</sub> = tar10 lesz.)"
    },
    "73": { "id": "w2", "txt": "A w<sub>2</sub> szó hatványát 1-gyel csökkentve az <i>x</i> értékre állítjuk...", "param": "x" },
    "74": { "id": "dw1fok", "txt": "Míg a derivált fokát <i>2</i>-re növeljük...", "param": "2" },
    "75": { "id": "storeinbtn", "txt": "A kiszámított <span style='font-family: Katex_Math;'><span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'> <table class='tort' style='border-collapse: collapse;margin: 0 3px;'><tr><td style='border-bottom:1px solid;'>1</td></tr><tr><td>1!</td></tr></table> </span>(-&part;<sup>1</sup>(&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x))&bullet;x</span> kifejezéssel átírjuk a tár tizeik értékét..." },

    // 3 deriválással

    "76": {
        "id": {
            "name": "input.tarcheckbox",
            "indx": 10,
            "hl": undefined
        },
        "txt": "Kipipáljuk a tár tizenegyedik elemét, mert ezt szeretnénk átírni: <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>) &rightarrow; <span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'><table class='tort' style='border-collapse: collapse;margin: 0 3px;'><tr><td style='border-bottom:1px solid;'>1</td></tr><tr><td>3!</td></tr></table></span>(&part;<sup>3</sup>(&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x))</span> &nbsp;..."
    },
    "77": {
        "id": {
            "name": "button.store2w1",
            "indx": 10,
            "hl": undefined
        },
        "txt": "A w<sub>1</sub> beviteli mező értékét a tár tizenegyedik elemére állítjuk a <button>w1</button> gombra kattintva... (w<sub>1</sub> = tar11 lesz.)"
    },
    "78": { "id": "w2", "txt": "A w<sub>2</sub> szó hatványát 1-gyel csökkentve az <i>üres</i> értékre állítjuk...", "param": "" },
    "79": { "id": "dw1fok", "txt": "Míg a derivált fokát <i>3</i>-ra növeljük...", "param": "3" },
    "80": { "id": "storeinbtn", "txt": "A kiszámított <span style='font-family: Katex_Math;'><span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'> <table class='tort' style='border-collapse: collapse;margin: 0 3px;'><tr><td style='border-bottom:1px solid;'>1</td></tr><tr><td>3!</td></tr></table> </span>(-&part;<sup>3</sup>(&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x<sup>2</sup>))</span> kifejezéssel átírjuk a tár tizenegyedik értékét..." },

    "81": { "id": "lastprev", "txt": "Megnézzük a tár összegét. Ez láthatóan az ( ) érték, amely igazolja képletünket helyességét..." },
    "82": { "id": "storetglbtn", "txt": "Bezárjuk a <i>tárat</i>." },
};

sugolepes = Object.keys(lepesObj).length;
document.getElementById("blepesall").innerHTML = "/ " + sugolepes;
