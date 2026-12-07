// Translations and language switching: English, French, Russian, Armenian.
(function () {
  var D = {
    en: {
      title: "Grade calculator",
      tagline: "Work out your average, weigh your subjects, and find the mark you need in the final.",
      scaleNote: "All marks are out of 20. The pass mark is 10.",
      language: "Language",
      navAvg: "Average", navWeighted: "Weighted", navFinal: "Final exam", navAbout: "About",

      avgTitle: "Simple average",
      avgHelp: "Enter your marks. Every mark counts the same.",
      markLabel: "Mark",
      addMark: "Add a mark",
      clear: "Clear all",
      remove: "Remove",
      resultAverage: "Your average",

      wTitle: "Weighted average",
      wHelp: "Give each subject its coefficient. A subject with coefficient 4 counts twice as much as one with coefficient 2.",
      subjectLabel: "Subject",
      coefLabel: "Coefficient",
      addSubject: "Add a subject",
      totalCoef: "Total coefficients: {n}",
      resultWeighted: "Your weighted average",

      fTitle: "What do I need in the final?",
      fHelp: "Enter what you have so far and how much the final counts. We find the mark you need.",
      fCurrent: "Current average (out of 20)",
      fDone: "Coefficients already done",
      fFinalCoef: "Coefficient of the final",
      fTarget: "Target average",
      needResult: "Mark needed in the final",
      needOk: "You need {n}/20 in the final to reach {target}.",
      needSecured: "Already secured: even 0 in the final keeps you at {target} or above.",
      needImpossible: "Out of reach: you would need {n}/20, which is above the maximum. Lower the target or check your numbers.",

      pass: "Pass. You are at 10/20 or above.",
      fail: "Not yet. You are {gap} points below the pass mark of 10.",
      emptyHint: "Enter at least one mark to see the result.",
      invalidHint: "Marks must be numbers from 0 to 20.",
      invalidCoef: "Coefficients must be numbers greater than 0.",

      aboutTitle: "About this app",
      aboutText: "Made by UFAR students for UFAR students. It runs in your browser, collects no data, and works offline when you open index.html."
    },

    fr: {
      title: "Calculateur de notes",
      tagline: "Calculez votre moyenne, pondérez vos matières et trouvez la note qu'il vous faut à l'examen final.",
      scaleNote: "Toutes les notes sont sur 20. La moyenne pour valider est 10.",
      language: "Langue",
      navAvg: "Moyenne", navWeighted: "Pondérée", navFinal: "Examen final", navAbout: "À propos",

      avgTitle: "Moyenne simple",
      avgHelp: "Saisissez vos notes. Chaque note compte pareil.",
      markLabel: "Note",
      addMark: "Ajouter une note",
      clear: "Tout effacer",
      remove: "Supprimer",
      resultAverage: "Votre moyenne",

      wTitle: "Moyenne pondérée",
      wHelp: "Donnez à chaque matière son coefficient. Une matière de coefficient 4 compte deux fois plus qu'une matière de coefficient 2.",
      subjectLabel: "Matière",
      coefLabel: "Coefficient",
      addSubject: "Ajouter une matière",
      totalCoef: "Total des coefficients : {n}",
      resultWeighted: "Votre moyenne pondérée",

      fTitle: "Que me faut-il à l'examen final ?",
      fHelp: "Indiquez votre moyenne actuelle et le poids de l'examen final. Nous calculons la note qu'il vous faut.",
      fCurrent: "Moyenne actuelle (sur 20)",
      fDone: "Coefficients déjà acquis",
      fFinalCoef: "Coefficient de l'examen final",
      fTarget: "Moyenne visée",
      needResult: "Note nécessaire à l'examen final",
      needOk: "Il vous faut {n}/20 à l'examen final pour atteindre {target}.",
      needSecured: "C'est acquis : même 0 à l'examen final vous maintient à {target} ou plus.",
      needImpossible: "Hors d'atteinte : il faudrait {n}/20, soit plus que le maximum. Baissez l'objectif ou vérifiez vos chiffres.",

      pass: "Validé. Vous êtes à 10/20 ou plus.",
      fail: "Pas encore. Il vous manque {gap} points pour atteindre 10.",
      emptyHint: "Saisissez au moins une note pour voir le résultat.",
      invalidHint: "Les notes doivent être des nombres de 0 à 20.",
      invalidCoef: "Les coefficients doivent être des nombres supérieurs à 0.",

      aboutTitle: "À propos de l'application",
      aboutText: "Créée par des étudiants de l'UFAR pour les étudiants de l'UFAR. Elle fonctionne dans votre navigateur, ne collecte aucune donnée et marche hors ligne quand vous ouvrez index.html."
    },

    ru: {
      title: "Калькулятор оценок",
      tagline: "Посчитайте средний балл, учтите коэффициенты и узнайте, какая оценка нужна на финальном экзамене.",
      scaleNote: "Все оценки по 20-балльной шкале. Проходной балл — 10.",
      language: "Язык",
      navAvg: "Среднее", navWeighted: "С коэффициентами", navFinal: "Финал", navAbout: "О приложении",

      avgTitle: "Среднее арифметическое",
      avgHelp: "Введите оценки. Каждая оценка имеет одинаковый вес.",
      markLabel: "Оценка",
      addMark: "Добавить оценку",
      clear: "Очистить всё",
      remove: "Удалить",
      resultAverage: "Ваш средний балл",

      wTitle: "Средневзвешенный балл",
      wHelp: "Укажите коэффициент каждого предмета. Предмет с коэффициентом 4 весит вдвое больше, чем предмет с коэффициентом 2.",
      subjectLabel: "Предмет",
      coefLabel: "Коэффициент",
      addSubject: "Добавить предмет",
      totalCoef: "Сумма коэффициентов: {n}",
      resultWeighted: "Ваш средневзвешенный балл",

      fTitle: "Что мне нужно на финале?",
      fHelp: "Укажите текущий средний балл и вес финального экзамена. Мы найдём нужную оценку.",
      fCurrent: "Текущий средний балл (из 20)",
      fDone: "Уже набранные коэффициенты",
      fFinalCoef: "Коэффициент финала",
      fTarget: "Желаемый средний балл",
      needResult: "Нужная оценка на финале",
      needOk: "Чтобы получить {target}, на финале нужно {n}/20.",
      needSecured: "Уже гарантировано: даже 0 на финале оставит вас на уровне {target} или выше.",
      needImpossible: "Недостижимо: нужно {n}/20, а это больше максимума. Снизьте цель или проверьте данные.",

      pass: "Зачёт. У вас 10/20 или выше.",
      fail: "Пока нет. До проходного балла 10 не хватает {gap}.",
      emptyHint: "Введите хотя бы одну оценку, чтобы увидеть результат.",
      invalidHint: "Оценки должны быть числами от 0 до 20.",
      invalidCoef: "Коэффициенты должны быть числами больше 0.",

      aboutTitle: "О приложении",
      aboutText: "Сделано студентами UFAR для студентов UFAR. Работает в браузере, не собирает данные и не требует интернета, если открыть index.html."
    },

    hy: {
      title: "Գնահատականների հաշվիչ",
      tagline: "Հաշվեք ձեր միջին գնահատականը, հաշվի առեք գործակիցները և իմացեք, թե ինչ գնահատական է պետք եզրափակիչ քննությունից։",
      scaleNote: "Բոլոր գնահատականները 20-միավորանոց սանդղակով են։ Անցողիկ միավորը 10-ն է։",
      language: "Լեզու",
      navAvg: "Միջին", navWeighted: "Գործակիցներով", navFinal: "Եզրափակիչ", navAbout: "Մասին",

      avgTitle: "Պարզ միջին",
      avgHelp: "Մուտքագրեք գնահատականները։ Յուրաքանչյուրը նույն կշիռն ունի։",
      markLabel: "Գնահատական",
      addMark: "Ավելացնել գնահատական",
      clear: "Մաքրել բոլորը",
      remove: "Հեռացնել",
      resultAverage: "Ձեր միջինը",

      wTitle: "Կշռված միջին",
      wHelp: "Նշեք յուրաքանչյուր առարկայի գործակիցը։ 4 գործակից ունեցող առարկան երկու անգամ ավելի շատ է հաշվվում, քան 2 գործակից ունեցողը։",
      subjectLabel: "Առարկա",
      coefLabel: "Գործակից",
      addSubject: "Ավելացնել առարկա",
      totalCoef: "Գործակիցների գումարը՝ {n}",
      resultWeighted: "Ձեր կշռված միջինը",

      fTitle: "Ի՞նչ է պետք եզրափակիչից",
      fHelp: "Նշեք ձեր ընթացիկ միջինը և եզրափակիչ քննության կշիռը։ Մենք կհաշվենք անհրաժեշտ գնահատականը։",
      fCurrent: "Ընթացիկ միջին (20-ից)",
      fDone: "Արդեն ստացված գործակիցներ",
      fFinalCoef: "Եզրափակիչի գործակիցը",
      fTarget: "Նպատակային միջին",
      needResult: "Անհրաժեշտ գնահատական եզրափակիչում",
      needOk: "{target}-ին հասնելու համար եզրափակիչում պետք է ստանալ {n}/20։",
      needSecured: "Արդեն ապահովված է. եզրափակիչում նույնիսկ 0-ի դեպքում կմնաք {target}-ից վերև կամ հավասար։",
      needImpossible: "Անհասանելի է. կպահանջվեր {n}/20, ինչը առավելագույնից բարձր է։ Իջեցրեք նպատակը կամ ստուգեք թվերը։",

      pass: "Անցել եք։ Դուք 10/20 կամ ավելի բարձր եք։",
      fail: "Դեռ ոչ։ Անցողիկ 10 միավորից պակասում է {gap}։",
      emptyHint: "Մուտքագրեք առնվազն մեկ գնահատական՝ արդյունքը տեսնելու համար։",
      invalidHint: "Գնահատականները պետք է լինեն թվեր 0-ից 20։",
      invalidCoef: "Գործակիցները պետք է լինեն 0-ից մեծ թվեր։",

      aboutTitle: "Հավելվածի մասին",
      aboutText: "Ստեղծվել է UFAR-ի ուսանողների կողմից UFAR-ի ուսանողների համար։ Աշխատում է բրաուզերում, տվյալներ չի հավաքում և աշխատում է առանց ինտերնետի, երբ բացում եք index.html-ը։"
    }
  };

  var lang = "en";
  try {
    var saved = localStorage.getItem("lang");
    if (saved && D[saved]) {
      lang = saved;
    } else {
      var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
      if (D[nav]) lang = nav;
    }
  } catch (e) { /* storage may be blocked on file:// - ignore */ }

  function t(key, vars) {
    var s = (D[lang] && D[lang][key]) || D.en[key] || key;
    if (vars) {
      for (var k in vars) s = s.split("{" + k + "}").join(vars[k]);
    }
    return s;
  }

  function apply(root) {
    root = root || document;
    root.querySelectorAll("[data-i18n]").forEach(function (n) {
      n.textContent = t(n.getAttribute("data-i18n"));
    });
    root.querySelectorAll("[data-i18n-placeholder]").forEach(function (n) {
      n.setAttribute("placeholder", t(n.getAttribute("data-i18n-placeholder")));
    });
    root.querySelectorAll("[data-i18n-aria]").forEach(function (n) {
      n.setAttribute("aria-label", t(n.getAttribute("data-i18n-aria")));
    });
  }

  function set(l) {
    if (!D[l]) return;
    lang = l;
    try { localStorage.setItem("lang", l); } catch (e) { /* ignore */ }
    document.documentElement.lang = l;
    document.title = t("title");
    apply(document);
    document.dispatchEvent(new Event("langchange"));
  }

  window.I18n = { t: t, apply: apply, set: set, get: function () { return lang; } };
})();
