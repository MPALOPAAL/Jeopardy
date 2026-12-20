/**
 * Jõulu-Jeopardy — eestikeelne küsimustepank
 *
 * Muuda seda faili, et vahetada kategooriaid, küsimusi ja vastuseid.
 *
 * joulud.html laadib selle tavalise skriptina, nii et mäng töötab
 * GitHub Pagesis ja ka siis, kui avad joulud.html otse kettalt.
 */
window.DEFAULT_QUESTIONS = {
  title: "Jõulu-Jeopardy",
  categories: [
    {
      name: "Eesti jõulutraditsioonid",
      clues: [
        {
          value: 100,
          question:
            "See tumedat värvi traditsiooniline jõuluroog on tehtud odratangust ja seaverest ning seda süüakse sageli pohlamoosiga.",
          answer: "Verivorst"
        },
        {
          value: 200,
          question:
            "Vanasti toodi jõuluõhtul tuppa põrandale just neid – nende peal magati, mängiti jõulumänge ja ennustati uue aasta viljasaaki.",
          answer: "Õled (jõuluõled)"
        },
        {
          value: 300,
          question:
            "Vanade kommete järgi ei tohtinud jõuluööl lauda ära koristada – toit jäeti lauale just nende jaoks, kes usuti öösel kodu külastavat.",
          answer: "Esivanemate hinged (lahkunud omaksed)"
        },
        {
          value: 400,
          question:
            "Just selle värvika nimega tunti Eesti rahvakalendris toomapäeva paiku tehtud õlgedest nukku, kes viidi salaja naabri ukse taha, et laiskus ja mustus oma majast ära saata.",
          answer: "Tahma-Toomas"
        },
        {
          value: 500,
          question:
            "Eesti rahvapärimuses usuti, et jõuluööl keskööl oskavad just nemad inimkeeles rääkida – aga neid pealt kuulata ei tohtinud.",
          answer: "Loomad (koduloomad)"
        }
      ]
    },
    {
      name: "Põlva linn",
      clues: [
        {
          value: 100,
          question:
            "See Põlva lõunaosas asuv looduskaitsealune metsapark ja laululava on tuntud nii laulupidude kui ka suvise muusikafestivali poolest.",
          answer: "Intsikurmu"
        },
        {
          value: 200,
          question:
            "Selle pallimänguga on Põlva kogu Eestis kõige kuulsam – kohalik meeskond Põlva Serviti on tulnud korduvalt Eesti meistriks.",
          answer: "Käsipall"
        },
        {
          value: 300,
          question:
            "See jõgi voolab läbi Põlva ürgoru ja 1966. aastal rajati selle lammile Põlva paisjärv.",
          answer: "Orajõgi (Ora jõgi)"
        },
        {
          value: 400,
          question:
            "Rahvapärimuse järgi olevat Põlva saanud oma nime selle kehaosa järgi, sest legendi kohaselt müüriti Põlva Maarja kiriku seina just selles asendis tüdruk.",
          answer: "Põlv (põlvili)"
        },
        {
          value: 500,
          question:
            "Põlva sai ametlikult linnaõigused alles taasiseseisvunud Eestis – 10. augustil just sel aastal.",
          answer: "1993"
        }
      ]
    },
    {
      name: "Tallinna linn",
      clues: [
        {
          value: 100,
          question:
            "Selle legendaarse kuju leiab Tallinna Raekoja torni tipust alates 1530. aastast.",
          answer: "Vana Toomas"
        },
        {
          value: 200,
          question:
            "Ajalooliste allikate järgi püstitati 1441. aastal Tallinna Raekoja platsile just see jõulusümbol, mida peetakse üheks maailma vanimaks omataoliseks avalikus linnaruumis.",
          answer: "Jõulukuusk (avalik jõulupuu)"
        },
        {
          value: 300,
          question:
            "See Tallinna vanalinna apteek Raekoja platsil on tegutsenud samas kohas juba vähemalt 1422. aastast ja on üks Euroopa vanimaid püsivalt tegutsevaid apteeke.",
          answer: "Raeapteek"
        },
        {
          value: 400,
          question:
            "See Tallinna suurim järv varustab pealinna joogiveega – ja legendi järgi uputab sealne vanake linna ära, kui Tallinn kunagi valmis saab.",
          answer: "Ülemiste järv"
        },
        {
          value: 500,
          question:
            "Aastatel 1549–1625 peeti seda Tallinna kirikut oma umbes 159-meetrise torniga üheks maailma kõrgeimaks ehitiseks.",
          answer: "Oleviste kirik"
        }
      ]
    },
    {
      name: "Välismaa jõulutraditsioonid",
      clues: [
        {
          value: 100,
          question:
            "Just sellel mandril tähistatakse jõule keset kuuma suve, nii et jõuluvana kujutatakse seal sageli surfamas ja jõululõunat peetakse rannas grillides.",
          answer: "Austraalia"
        },
        {
          value: 200,
          question:
            "Selles Skandinaavia riigis püstitatakse igal detsembril Gävle linnas hiiglaslik õlgedest jõulusokk (Julbocken), mis on aastakümnete jooksul korduvalt maha põletatud.",
          answer: "Rootsi"
        },
        {
          value: 300,
          question:
            "Selles riigis peidetakse jõulupudingu (mandlipudru risalamande) sisse üks terve mandel – kes selle oma kausist leiab, saab väikese kingituse.",
          answer: "Taani"
        },
        {
          value: 400,
          question:
            "Islandi jõulupärimuses ei käi lastel külas üks jõuluvana, vaid tervelt nii mitu vallatut jõulupoissi (Jólasveinar), kes tulevad mägedest ükshaaval enne jõule.",
          answer: "13"
        },
        {
          value: 500,
          question:
            "Selles Kesk-Euroopa riigis toob lastele detsembri alguses hirmu nahka sarvedega karvane deemonlik tegelane nimega Krampus, kes käib kaasas Püha Nikolausega.",
          answer: "Austria (ka Saksamaa / Baieri)"
        }
      ]
    },
    {
      name: "Jõulufilmid ja -laulud",
      clues: [
        {
          value: 100,
          question:
            "See 1990. aasta komöödia jutustab kaheksa-aastasest Kevinist, kes jääb jõuludeks kogemata üksi koju ja peab kahte murdvarast eemal hoidma.",
          answer: "Üksinda kodus (Home Alone)"
        },
        {
          value: 200,
          question:
            "See 1994. aasta ülemaailmne jõuluhitt, mille esitab Mariah Carey, tõuseb igal detsembril uuesti edetabelite tippu.",
          answer: "All I Want for Christmas Is You"
        },
        {
          value: 300,
          question:
            "Selles 1984. aasta jõululaulus laulab ansambel Wham! sellest, kuidas ta andis eelmisel jõulul kellelegi oma südame, aga juba järgmisel päeval anti see ära.",
          answer: "Last Christmas"
        },
        {
          value: 400,
          question:
            "See maailmakuulus jõululaul kanti esmakordselt ette 1818. aasta jõuluõhtul väikeses Austria külas Oberndorfis.",
          answer: "Püha öö (Stille Nacht)"
        },
        {
          value: 500,
          question:
            "See 2003. aasta briti romantiline jõulufilm põimib kokku kümme armastuslugu Londonis viie nädala jooksul enne jõule – kuulsas stseenis tantsib peaminister (Hugh Grant) mööda Downing Streeti treppe.",
          answer: "Armastus on see (Love Actually)"
        }
      ]
    }
  ]
};
