lepessoronkov = 1;
strinit = "A <div style='border:1px solid;margin:5px 0;padding:3px 10px;font-family: Katex_Math;'>reg<sub><span style='font-size:larger;'>⧢</span></sub>(&part;<sup style='vertical-align: 8px;'>m</sup><sub style='margin-left: -10px;'>n</sub>(x<sup>b</sup>)) = <span class='block' style='transform: scale(1.7);'>∑</span><sub style='vertical-align:-1.6em;margin-left:-2em;'>0&leq;j&leq;b-1</sub><span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'> <table class='tort' style='border-collapse: collapse;margin: 0 3px;'> <tr> <td style='border-bottom:1px solid;'>(-1)<sup>j</sup></td> </tr> <tr> <td>j!</td> </tr> </table> </span>&part;<sup>k</sup>([&part;<sup style='vertical-align: 8px;'>m</sup><sub style='margin-left: -10px;'>n</sub>(x<sup>b-j</sup>)]<sup>reg</sup>)</div> képletet fogjuk ellenőrizni n = 1; m = 3; b = 4 paraméterekkel. A számítás két fázisból fog állni. Az I. fázisban a tárba beviszünk öt Ihara-Kaneko deriváltat, majd a második fázisban a tár néhány elemét az alapderiváltjával átírunk.";

lepesObj = {
    "1": { "id": "tglopts", "txt": "Megnyitjuk a <i>Beállítások</i> panelt..." },
    "2": { "id": "xymonom", "txt": "Az <label>xxxyy→x<sup>3</sup>y<sup>2</sup></label><input type='checkbox' name='xymonom' shtuffleWans();' style='height: 20px; width: 20px; vertical-align: middle; margin-right: 10px; filter: none;' class=''> jelölőnégyzetet kipipáljuk..." },
    "3": { "id": "selectdiff", "txt": "A deriválást a ∂ₙ (IK) Ihara-Kaneko deriváltra állítjuk, n = 1 alapértékkel...", "param": "dn" },
    "4": { "id": "tglopts", "txt": "Bezárjuk a <i>Beállítások</i> panelt..." },
    "5": { "id": "w1", "txt": "A w<sub>1</sub> szó értékét <i>x4</i>-re állítjuk...", "param": "x4" },
    "6": { "id": "w2", "txt": "A w<sub>2</sub> szó értékének pedig az  <i>üres</i> szót választjuk...", "param": "" },
    "7": { "id": "dw1fok", "txt": "A derivált fokát <i>3</i>-ra növeljük...", "param": "3" },
    "8": { "id": "nstore", "txt": "A tár méretét <i>5</i>-re állítjuk...", "param": "5" },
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
    "14": {
        "id": {
            "name": "#detTable tr td",
            "indx": 0,
            "hl": "#detTable"
        },
        "txt": "Megnyitjuk a kimenet helyi menüjét..."
    },
    "15": { "id": "shouthbtnreg", "txt": "A jobbolldal j = 0-hoz tartozó <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>4</sup>)</span> derivált reguláris részét vesszük &rightarrow; <span style='font-family: Katex_Math;'>[&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>4</sup>)]<sup>reg</sup></span> &nbsp;...", "postscroll": "#shouth" },
    "16": { "id": "storeinbtn", "txt": "A kiszámított reguláris részt bevisszük a tárba...." },
    "17": { "id": "w1", "txt": "A w<sub>1</sub> szót <i>x3</i> értékre állítjuk...", "param": "x3" },
    "18": {
        "id": {
            "name": "#detTable tr td",
            "indx": 0,
            "hl": "#detTable"
        },
        "txt": "Megnyitjuk a kimenet helyi menüjét..."
    },
    "19": { "id": "shouthbtnreg", "txt": "A jobbolldal j = 1-hez tartozó <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>3</sup>)</span> derivált reguláris részét vesszük &rightarrow; <span style='font-family: Katex_Math;'>[&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>3</sup>)]<sup>reg</sup></span> &nbsp;...", "postscroll": "#shouth" },
    "20": { "id": "storeinbtn", "txt": "A kiszámított reguláris részt bevisszük a tárba..." },
    "21": { "id": "w1", "txt": "A w<sub>1</sub> szót <i>x2</i> értékre állítjuk...", "param": "x2" },
    "22": {
        "id": {
            "name": "#detTable tr td",
            "indx": 0,
            "hl": "#detTable"
        },
        "txt": "Megnyitjuk a kimenet helyi menüjét..."
    },
    "23": { "id": "shouthbtnreg", "txt": "A jobbolldal j = 2-höz tartozó <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>)</span> derivált reguláris részét vesszük &rightarrow; <span style='font-family: Katex_Math;'>[&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>)]<sup>reg</sup></span> &nbsp;...", "postscroll": "#shouth" },
    "24": { "id": "storeinbtn", "txt": "A kiszámított reguláris részt bevisszük a tárba..." },
    "25": { "id": "w1", "txt": "A w<sub>1</sub> szót <i>x</i> értékre állítjuk...", "param": "x" },
    "26": { "id": "storeinbtn", "txt": "A jobbolldal j = 3-hoz tartozó <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>1</sup>)</span> derivált reguláris, ezért nem kell a reguláris részét vennünk, rögtön bevihetjük a tárba. A tár ezzel meg is telt. <b style='color:#59ff54;'>VÉGE az I. FÁZISNAK.</b>..." },
    "27": { "id": "tglopts", "txt": "<b style='color:#59ff54;'>A II. fázisban</b> a tárban lévő három elem alapderiválját kell vennünk, ezért ismét megnyitjuk a <i>Beállítások</i> panelt..." },
    "28": { "id": "selectdiff", "txt": "Deriváltnak a ∂  alapderiváltat választjuk...", "param": "mienk" },
    "29": { "id": "tglopts", "txt": "Bezárjuk a <i>Beállítások</i> panelt..." },
    "30": { "id": "dw1fok", "txt": "A derivált fokát <i>1</i>-re állítjuk...", "param": "1" },
    "31": { "id": "dw1fakte", "txt": "A deriváltakat  a fokszámuk faktoriálisával osztva, váltakozó előjellel kell számítani..." },
    "32": { "id": "storetglbtn", "txt": "Kinyitjuk a <i>tárat</i>..." },
    "33": {
        "id": {
            "name": "input.tarcheckbox",
            "indx": 2,
            "hl": undefined
        },
        "txt": "Kipipáljuk a tár harmadik elemét, mert ezt szeretnénk átírni: <span style='font-family: Katex_Math;'>[&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>3</sup>)]<sup>reg</sup></span> &rightarrow; <span style='font-family: Katex_Math;'><span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'> <table class='tort' style='border-collapse: collapse;margin: 0 3px;'> <tr> <td style='border-bottom:1px solid;'>(-1)<sup>1</sup></td></tr><tr><td>1!</td></tr></table> </span>&part;<sup>1</sup>([&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left:-7px;'>1</sub>(x<sup>3</sup>)]<sup>reg</sup>)</span> &nbsp;..."
    },
    "34": {
        "id": {
            "name": "button.store2w1",
            "indx": 2,
            "hl": undefined
        },
        "txt": "A w<sub>1</sub> beviteli mező értékét a tár harmadik elemére állítjuk a <button>w1</button> gombra kattintva... (w<sub>1</sub> = tar3 lesz.)"
    },
    "35": { "id": "storeinbtn", "txt": "A kiszámított deriválttal átírjuk a tár harmadik értékét..." },
    "36": {
        "id": {
            "name": "input.tarcheckbox",
            "indx": 3,
            "hl": undefined
        },
        "txt": "Kipipáljuk a tár negyedik elemét, mert ezt szeretnénk átírni: <span style='font-family: Katex_Math;'>[&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>)]<sup>reg</sup></span> &rightarrow; <span style='font-family: Katex_Math;'><span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'> <table class='tort' style='border-collapse: collapse;margin: 0 3px;'><tr><td style='border-bottom:1px solid;'>(-1)<sup>2</sup></td></tr><tr><td>2!</td></tr></table> </span>&part;<sup>1</sup>([&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>)]<sup>reg</sup>)</span> &nbsp;..."
    },
    "37": {
        "id": {
            "name": "button.store2w1",
            "indx": 3,
            "hl": undefined
        },
        "txt": "A w<sub>1</sub> beviteli mező értékét a tár negyedik elemére állítjuk a <button>w1</button> gombra kattintva... (w<sub>1</sub> = tar4 lesz.)"
    },
    "38": { "id": "dw1fok", "txt": "A derivált fokát <i>2</i>-re növeljük...", "param": "2" },
    "39": { "id": "storeinbtn", "txt": "A kiszámított deriválttal átírjuk a tár negyedik értékét..." },
    "40": {
        "id": {
            "name": "input.tarcheckbox",
            "indx": 4,
            "hl": undefined
        },
        "txt": "Kipipáljuk a tár ötödik elemét, mert ezt szeretnénk átírni: <span style='font-family: Katex_Math;'>[&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>1</sup>)]<sup>reg</sup></span> &rightarrow; <span style='font-family: Katex_Math;'><span style='display:inline-block;vertical-align: middle;text-align:center;font-size:90%;line-height:normal;'> <table class='tort' style='border-collapse: collapse;margin: 0 3px;'> <tr> <td style='border-bottom:1px solid;'>(-1)<sup>3</sup></td></tr><tr><td>3!</td></tr></table></span>&part;<sup>3</sup>([&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>1</sup>)]<sup>reg</sup>)</span> &nbsp;..."
    },
    "41": {
        "id": {
            "name": "button.store2w1",
            "indx": 4,
            "hl": undefined
        },
        "txt": "A w<sub>1</sub> beviteli mező értékét a tár ötödik elemére állítjuk a <button>w1</button> gombra kattintva... (w<sub>1</sub> = tar5 lesz.)"
    },
    "42": { "id": "dw1fok", "txt": "A derivált fokát <i>3</i>-ra növeljük...", "param": "3" },
    "43": { "id": "storeinbtn", "txt": "A kiszámított deriválttal átírjuk a tár ötödik értékét..." },
    "44": { "id": "lastprev", "txt": "Megnézzük a tár összegét. Ez láthatóan az ( ) érték, amely igazolja képletünket helyességét..." },
    "45": { "id": "storetglbtn", "txt": "Bezárjuk a <i>tárat</i>." },
};


sugolepes = Object.keys(lepesObj).length;
document.getElementById("blepesall").innerHTML = "/ " + sugolepes;
