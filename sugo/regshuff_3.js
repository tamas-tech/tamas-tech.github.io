lepessoronkov = 1;
strinit = "A <div style='border:1px solid;margin:5px 0;padding:3px 10px;font-family: Katex_Math;'>reg<sub><span style='font-size:larger;'>⧢</span></sub>(&part;<sup style='vertical-align: 8px;'>m</sup><sub style='  margin-left: -10px;'>n</sub>(x<sup>b</sup>)) = <span class='block' style='transform: scale(1.7);'>∑</span> <sub style='vertical-align:-1.6em;margin-left:-2.2em;'>0&leq;j&leq;b-1</sub> &part;<sup style='vertical-align: 8px;'>m</sup><sub style='  margin-left: -10px;'>n</sub>(x<sup>b-j</sup>)<span style='font-size:larger;margin: 0 4px;'>⧢</span>x<sup>j</sup></div> képletet fogjuk ellenőrizni n = 1; m = 3; b = 4 paraméterekkel. A számítás két fázisból fog állni. Az I. fázisban a tárba viszünk öt Ihara-Kaneko deriváltat, majd a második fázisban a tár néhány elemének vesszük a shuffle-szorzatát a megfelelő <i>x</i> hatvánnyal.";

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
    "14": { "id": "storeinbtn", "txt": "A jobbolldal j = 0-hoz tartozó <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>4</sup>)</span> deriváltat bevisszük a tárba...." },
    "15": { "id": "w1", "txt": "A w<sub>1</sub> szó hatványát <i>3</i>-ra csökkentjük...", "param": "x3" },
    "16": { "id": "woutcoeff", "txt": "A <span style='font-family: Katex_Math;'>A &part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>3</sup>)</span> deriváltat <i>ellentétes előjellel</i> szeretnénk a tárba vinni...", "param": "-1" },
    "17": { "id": "storeinbtn", "txt": "A <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>3</sup>)</span> deriváltat bevisszük a tárba...." },

    "18": { "id": "w1", "txt": "A w<sub>1</sub> szó hatványát <i>2</i>-re csökkentjük...", "param": "x2" },
    "19": { "id": "woutcoeff", "txt": "A <span style='font-family: Katex_Math;'>A &part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>)</span> deriváltat <i>nem</i> ellentétes előjellel szeretnénk a tárba vinni...", "param": "1" },
    "20": { "id": "storeinbtn", "txt": "A <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>)</span> deriváltat bevisszük a tárba...." },

    "21": { "id": "w1", "txt": "A w<sub>1</sub> szó hatványát <i>1</i>-re csökkentjük...", "param": "x" },
    "22": { "id": "woutcoeff", "txt": "A <span style='font-family: Katex_Math;'>A &part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>)</span> deriváltat <i>ellentétes előjellel</i> szeretnénk a tárba vinni...", "param": "-1" },
    "23": { "id": "storeinbtn", "txt": "A <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x)</span> deriváltat bevisszük a tárba.  A tár ezzel meg is telt..." },
    "24": { "id": "woutcoeff", "txt": "A kimenet -1-gyel való szorzását visszaállítjuk 1-re, nehogy véletlenül igy felejtsük.  <b style='color:#59ff54;'>VÉGE AZ I. FÁZISNAK...", "param": "1" },
    "25": {
        "id": {
            "name": "#cshstselecttarto input.jtoggler-radio",
            "indx": "0",
            "hl": "#cshstselecttarto .jtoggler-control"
        },
        "txt": "<b style='color:#59ff54;'>A II. fázisban</b> a tárban lévő három elemnek a shuffle-szorzatát kel venni <i>x</i> megfelelő hatványával, ezért a műveletnek a shuffle-szorzatot választjuk..."
    },
    "26": { "id": "w2", "txt": "A w<sub>2</sub> szó értékét <i>x</i>-re állítjuk ...", "param": "x" },
    "27": { "id": "dw1fok", "txt": "A derivált fokát <i>0</i>-ra csökkentjük...", "param": "0" },
    "28": { "id": "storetglbtn", "txt": "Kinyitjuk a <i>tárat</i>..." },
    "29": {
        "id": {
            "name": "input.tarcheckbox",
            "indx": 2,
            "hl": undefined
        },
        "txt": "Kipipáljuk a tár harmadik elemét, mert ezt szeretnénk átírni: <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>3</sup>)</span> &rightarrow; <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>3</sup>)<span style='font-size:larger;margin: 0 4px;'>⧢</span>x</span> &nbsp;..."
    },
    "30": {
        "id": {
            "name": "button.store2w1",
            "indx": 2,
            "hl": undefined
        },
        "txt": "A w<sub>1</sub> beviteli mező értékét a tár harmadik elemére állítjuk a <button>w1</button> gombra kattintva... (w<sub>1</sub> = tar3 lesz.)"
    },
    "31": { "id": "storeinbtn", "txt": "A kiszámított shuffle-szorzattal átírjuk a tár harmadik értékét..." },

    "32": { "id": "w2", "txt": "A w<sub>2</sub> szót hatványát <i>2</i>-re növeljük...", "param": "x2" },
    "33": {
        "id": {
            "name": "input.tarcheckbox",
            "indx": 3,
            "hl": undefined
        },
        "txt": "Kipipáljuk a tár negyedik elemét, mert ezt szeretnénk átírni: <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>)</span> &rightarrow; <span style='font-family: Katex_Math;'>&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x<sup>2</sup>)<span style='font-size:larger;margin: 0 4px;'>⧢</span>x<sup>2</sup></span> &nbsp;..."
    },
    "34": {
        "id": {
            "name": "button.store2w1",
            "indx": 3,
            "hl": undefined
        },
        "txt": "A w<sub>1</sub> beviteli mező értékét a tár negyedik elemére állítjuk a <button>w1</button> gombra kattintva... (w<sub>1</sub> = tar4 lesz.)"
    },
    "35": { "id": "storeinbtn", "txt": "A kiszámított shuffle-szorzattal átírjuk a tár negyedik értékét..." },

    "36": { "id": "w2", "txt": "A w<sub>2</sub> szót hatványát <i>3</i>-ra növeljük...", "param": "x3" },
    "37": {
        "id": {
            "name": "input.tarcheckbox",
            "indx": 4,
            "hl": undefined
        },
        "txt": "Kipipáljuk a tár ötödik elemét, mert ezt szeretnénk átírni: <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x)</span> &rightarrow; <span style='font-family: Katex_Math;'>-&part;<sup style='vertical-align: 8px;'>3</sup><sub style='margin-left: -10px;'>1</sub>(x)<span style='font-size:larger;margin: 0 4px;'>⧢</span>x<sup>3</sup></span> &nbsp;..."
    },
    "38": {
        "id": {
            "name": "button.store2w1",
            "indx": 4,
            "hl": undefined
        },
        "txt": "A w<sub>1</sub> beviteli mező értékét a tár ötödik elemére állítjuk a <button>w1</button> gombra kattintva... (w<sub>1</sub> = tar5 lesz.)"
    },
    "39": { "id": "storeinbtn", "txt": "A kiszámított shuffle-szorzattal átírjuk a tár ötödik értékét..." },
    "40": { "id": "lastprev", "txt": "Megnézzük a tár összegét. Ez láthatóan az ( ) érték, amely igazolja képletünket helyességét..." },
    "41": { "id": "storetglbtn", "txt": "Bezárjuk a <i>tárat</i>." },
};


sugolepes = Object.keys(lepesObj).length;
document.getElementById("blepesall").innerHTML = "/ " + sugolepes;